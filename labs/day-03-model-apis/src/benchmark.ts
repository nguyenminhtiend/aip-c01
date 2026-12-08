import { mkdir, appendFile, writeFile } from 'node:fs/promises';
import { BedrockRuntimeClient, type ConverseCommandInput } from '@aws-sdk/client-bedrock-runtime';
import { ModelAdapter, InvocationFailure, awsTransport, estimateUsd, parseAnswer } from './adapter.js';
import { cases, promptFor, system } from './fixtures.js';

// Dated public Standard/on-demand US East (N. Virginia) rates; refresh before use.
const models = [
  { id: 'amazon.nova-micro-v1:0', inputPerMillion: 0.035, outputPerMillion: 0.14 },
  { id: 'amazon.nova-lite-v1:0', inputPerMillion: 0.06, outputPerMillion: 0.24 },
] as const;
const region = 'us-east-1';
const inferenceConfig = { maxTokens: 256, temperature: 0.1, topP: 0.9 };

async function main() {
  if (process.argv.length !== 3 || process.argv[2] !== '--live') {
    console.log('No AWS call made. Read README.md first. To make 18 billable calls: npm run benchmark -- --live');
    return;
  }
  if (process.env.AWS_REGION && process.env.AWS_REGION !== region) {
    throw new Error('This exercise is pinned to us-east-1; review model support, residency and pricing before changing it.');
  }
  const run = new Date().toISOString().replace(/[:.]/g, '-');
  const directory = `results/${run}`;
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/manifest.json`, JSON.stringify({
    run, region, models, inferenceConfig, promptVersion: 'day03-v1', fixtureVersion: 'day03-v1',
    ratesChecked: '2026-12-07', pricingUrl: 'https://aws.amazon.com/bedrock/pricing/',
    repetitions: 2, maxAttempts: 1, timeoutMs: 30000,
    node: process.version, evidence: 'LIVE; human quality review pending',
  }, null, 2) + '\n');
  const client = new BedrockRuntimeClient({ region, maxAttempts: 1 });
  const adapter = new ModelAdapter(awsTransport(client));
  let failures = 0;
  try {
    // Two buffered API smoke calls. These are billable, excluded from streaming targets.
    // Then 16 paired streaming calls, reversing model order on the second repetition.
    for (const mode of ['converse', 'stream'] as const) {
      const selectedCases = mode === 'converse' ? cases.slice(0, 1) : cases;
      const repetitions = mode === 'converse' ? 1 : 2;
      for (let repeat = 1; repeat <= repetitions; repeat++) {
        for (const item of selectedCases) {
          for (const model of repeat === 1 ? models : [...models].reverse()) {
            const input: ConverseCommandInput = {
              modelId: model.id, system: [{ text: system }],
              messages: [{ role: 'user', content: [{ text: promptFor(item) }] }],
              inferenceConfig,
            };
            const common = { mode, repeat, caseId: item.id, modelId: model.id, region };
            try {
              const measured = await adapter.invoke(input, mode);
              const record = { ...common, status: 'complete', ...measured,
                estimatedUsd: estimateUsd(measured.usage, model.inputPerMillion, model.outputPerMillion),
                schemaValid: parseAnswer(measured.text) !== null, quality: 'HUMAN_REVIEW_REQUIRED' };
              await appendFile(`${directory}/measurements.jsonl`, JSON.stringify(record) + '\n');
              console.log(`${mode} ${model.id} ${item.id} repeat=${repeat} complete`);
            } catch (error) {
              if (!(error instanceof InvocationFailure)) throw error;
              failures++;
              // Keep partial output and timing; do not label a failed/partial answer successful.
              // Service errors can contain sensitive context: persist a category, not their message.
              const safeKind = /^[A-Za-z][A-Za-z0-9]*$/.test(error.kind) ? error.kind : 'RequestFailure';
              await appendFile(`${directory}/measurements.jsonl`, JSON.stringify({
                ...common, status: 'failed', error: safeKind, ...error.partial,
                estimatedUsd: null, billing: 'unknown; failed calls may incur usage', quality: 'FAILED',
              }) + '\n');
              console.error(`${mode} ${model.id} ${item.id} repeat=${repeat} failed: ${safeKind}`);
            }
          }
        }
      }
    }
  } finally { client.destroy(); }
  console.log(`Saved ${directory}. Failures: ${failures}. Complete the human rubric and report-template.md.`);
  if (failures) process.exitCode = 1;
}

main().catch(error => {
  console.error(error instanceof Error ? error.name : 'UnknownFailure');
  process.exitCode = 1;
});
