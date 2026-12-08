import {
  BedrockRuntimeClient, ConverseCommand, ConverseStreamCommand,
  type ConverseCommandInput, type ConverseCommandOutput,
  type ConverseStreamCommandOutput, type TokenUsage,
} from '@aws-sdk/client-bedrock-runtime';

export interface Transport {
  converse(input: ConverseCommandInput, signal: AbortSignal): Promise<ConverseCommandOutput>;
  stream(input: ConverseCommandInput, signal: AbortSignal): Promise<ConverseStreamCommandOutput>;
}

export function awsTransport(client: BedrockRuntimeClient): Transport {
  return {
    converse: (input, abortSignal) => client.send(new ConverseCommand(input), { abortSignal }),
    stream: (input, abortSignal) => client.send(new ConverseStreamCommand(input), { abortSignal }),
  };
}

export type Measurement = {
  text: string;
  firstTextMs: number | null;
  elapsedMs: number;
  stopReason: string | null;
  usage: TokenUsage | null;
  serviceLatencyMs: number | null;
};

export class InvocationFailure extends Error {
  constructor(public readonly kind: string, public readonly partial: Measurement) {
    super(kind);
    this.name = 'InvocationFailure';
  }
}

export class ModelAdapter {
  constructor(private readonly transport: Transport, private readonly now = () => performance.now()) {}

  async invoke(input: ConverseCommandInput, mode: 'converse' | 'stream', timeoutMs = 30_000): Promise<Measurement> {
    const started = this.now();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const result: Measurement = { text: '', firstTextMs: null, elapsedMs: 0, stopReason: null, usage: null, serviceLatencyMs: null };
    try {
      if (mode === 'converse') {
        const response = await this.transport.converse(input, controller.signal);
        result.text = (response.output?.message?.content ?? []).map(block => block.text ?? '').join('');
        result.usage = response.usage ?? null;
        result.stopReason = response.stopReason ?? null;
        result.serviceLatencyMs = response.metrics?.latencyMs ?? null;
        // A buffered response cannot reveal time to first generated text.
      } else {
        const response = await this.transport.stream(input, controller.signal);
        if (!response.stream) throw new Error('MissingStream');
        for await (const event of response.stream) {
          // HTTP success does not rule out a later modeled exception event.
          const errorKey = Object.keys(event).find(key => key.endsWith('Exception'));
          if (errorKey) throw new Error(errorKey);
          if ('$unknown' in event) throw new Error('UnknownStreamEvent');
          const delta = event.contentBlockDelta?.delta?.text;
          if (delta !== undefined && delta.length > 0) {
            result.firstTextMs ??= this.now() - started;
            result.text += delta;
          }
          if (event.messageStop) result.stopReason = event.messageStop.stopReason ?? null;
          if (event.metadata) {
            result.usage = event.metadata.usage ?? null;
            result.serviceLatencyMs = event.metadata.metrics?.latencyMs ?? null;
          }
        }
      }
      if (controller.signal.aborted) throw new Error('DeadlineExceeded');
      if (!result.text || !result.usage || !result.stopReason ||
          !Number.isFinite(result.usage.inputTokens) || !Number.isFinite(result.usage.outputTokens)) {
        throw new Error('IncompleteResponse');
      }
      if (mode === 'stream' && result.firstTextMs === null) throw new Error('MissingFirstText');
      result.elapsedMs = this.now() - started;
      return result;
    } catch (error) {
      result.elapsedMs = this.now() - started;
      const kind = error instanceof Error ? (error.name === 'Error' ? error.message : error.name) : 'UnknownFailure';
      throw new InvocationFailure(controller.signal.aborted ? 'DeadlineExceeded' : kind, result);
    } finally {
      clearTimeout(timer);
    }
  }
}

export function estimateUsd(usage: TokenUsage | null, inputPerMillion: number, outputPerMillion: number): number | null {
  // This exercise selects uncached Standard text inference. Unknown billing stays unknown.
  if (!usage || typeof usage.inputTokens !== 'number' || typeof usage.outputTokens !== 'number' ||
      (usage.cacheReadInputTokens ?? 0) > 0 || (usage.cacheWriteInputTokens ?? 0) > 0) return null;
  return (usage.inputTokens * inputPerMillion + usage.outputTokens * outputPerMillion) / 1_000_000;
}

export function parseAnswer(text: string): { answer: string; sourceId: string | null; abstained: boolean } | null {
  try {
    const value: unknown = JSON.parse(text);
    if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
    const item = value as Record<string, unknown>;
    if (Object.keys(item).sort().join(',') !== 'abstained,answer,sourceId') return null;
    if (typeof item.answer !== 'string' || !item.answer.trim() || typeof item.abstained !== 'boolean') return null;
    if (item.sourceId !== null && typeof item.sourceId !== 'string') return null;
    return { answer: item.answer, sourceId: item.sourceId, abstained: item.abstained };
  } catch { return null; }
}
