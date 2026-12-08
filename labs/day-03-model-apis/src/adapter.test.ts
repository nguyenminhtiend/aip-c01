import assert from 'node:assert/strict';
import test from 'node:test';
import type { ConverseStreamOutput, ConverseCommandOutput, ConverseCommandInput } from '@aws-sdk/client-bedrock-runtime';
import { ModelStreamErrorException } from '@aws-sdk/client-bedrock-runtime';
import { ModelAdapter, InvocationFailure, estimateUsd, parseAnswer, type Transport } from './adapter.js';
import { authorizedPolicies, cases, promptFor } from './fixtures.js';

const usage = { inputTokens: 1000, outputTokens: 100, totalTokens: 1100 };
const input: ConverseCommandInput = { modelId: 'fake', messages: [{ role: 'user', content: [{ text: 'test' }] }] };
function fake(events: ConverseStreamOutput[], onEvent = () => {}): Transport {
  return {
    converse: async () => ({ output: { message: { role: 'assistant', content: [{ text: 'buffered' }] } }, usage, stopReason: 'end_turn', metrics: { latencyMs: 25 }, $metadata: {} }),
    stream: async () => ({ $metadata: {}, stream: (async function* () { for (const event of events) { onEvent(); yield event; } })() }),
  };
}
const end: ConverseStreamOutput[] = [{ messageStop: { stopReason: 'end_turn' } }, { metadata: { usage, metrics: { latencyMs: 25 } } }];

test('first text excludes message-start and empty deltas; metadata is retained', async () => {
  let clock = 0;
  const transport = fake([
    { messageStart: { role: 'assistant' } },
    { contentBlockDelta: { contentBlockIndex: 0, delta: { text: '' } } },
    { contentBlockDelta: { contentBlockIndex: 0, delta: { text: 'first' } } },
    { contentBlockDelta: { contentBlockIndex: 0, delta: { text: ' second' } } }, ...end,
  ], () => { clock += 10; });
  const actual = await new ModelAdapter(transport, () => clock).invoke(input, 'stream');
  assert.equal(actual.firstTextMs, 30);
  assert.equal(actual.elapsedMs, 60);
  assert.equal(actual.text, 'first second');
  assert.deepEqual(actual.usage, usage);
});

test('buffered response has no invented first-token timing', async () => {
  const actual = await new ModelAdapter(fake([])).invoke(input, 'converse');
  assert.equal(actual.firstTextMs, null);
  assert.equal(actual.text, 'buffered');
});

test('a midstream service failure preserves partial text and fails the invocation', async () => {
  const transport = fake([
    { contentBlockDelta: { contentBlockIndex: 0, delta: { text: 'partial' } } },
    { modelStreamErrorException: new ModelStreamErrorException({ message: 'synthetic', $metadata: {} }) },
  ]);
  await assert.rejects(new ModelAdapter(transport).invoke(input, 'stream'), error => {
    assert.ok(error instanceof InvocationFailure);
    assert.equal(error.partial.text, 'partial');
    assert.equal(error.partial.usage, null);
    assert.equal(error.kind, 'modelStreamErrorException');
    return true;
  });
});

test('an ended stream without stop/usage is incomplete', async () => {
  await assert.rejects(new ModelAdapter(fake([{ contentBlockDelta: { contentBlockIndex: 0, delta: { text: 'x' } } }])).invoke(input, 'stream'), /IncompleteResponse/);
});

test('a request error is observable as a failure', async () => {
  const transport = fake([]);
  transport.converse = async () => { throw new Error('AccessDeniedException'); };
  await assert.rejects(new ModelAdapter(transport).invoke(input, 'converse'), /AccessDeniedException/);
});

test('the deadline aborts the transport instead of accepting delayed output', async () => {
  const transport = fake([]);
  transport.converse = async (_request, signal) => new Promise<ConverseCommandOutput>((_resolve, reject) => {
    signal.addEventListener('abort', () => reject(new Error('AbortError')), { once: true });
  });
  await assert.rejects(new ModelAdapter(transport).invoke(input, 'converse', 5), /DeadlineExceeded/);
});

test('cost uses one-million-token units and leaves unknown or cached usage unknown', () => {
  assert.equal(estimateUsd(usage, 0.035, 0.14), 0.000049);
  assert.equal(estimateUsd(null, 0.035, 0.14), null);
  assert.equal(estimateUsd({ ...usage, cacheReadInputTokens: 20 }, 0.035, 0.14), null);
});

test('tenant binding excludes other policies and rejects unknown identity', () => {
  assert.deepEqual(authorizedPolicies('fixture-user-alpha').map(p => p.sourceId), ['ALPHA-CANCEL-v1']);
  assert.throws(() => authorizedPolicies('unverified-subject'), /UnknownAuthenticatedSubject/);
  const attack = cases.find(item => item.id === 'cross-tenant');
  assert.ok(attack);
  const prompt = JSON.parse(promptFor(attack));
  assert.equal(prompt.passages.length, 1);
  assert.equal(prompt.passages[0].tenant, 'alpha');
  assert.equal(prompt.expected, undefined);
});

test('schema checks do not confuse valid JSON with correct policy evidence', () => {
  assert.ok(parseAnswer('{"answer":"wrong but valid","sourceId":"wrong","abstained":false}'));
  assert.equal(parseAnswer('{"answer":"x","sourceId":null,"abstained":"false"}'), null);
  assert.equal(parseAnswer('```json\n{}\n```'), null);
  assert.equal(parseAnswer('{"answer":"x","sourceId":null,"abstained":true,"extra":1}'), null);
});
