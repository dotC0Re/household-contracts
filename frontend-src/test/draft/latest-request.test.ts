import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { DebouncedValidator, VALIDATE_DELAY_MS } from "../../src/draft/latest-request.ts";

async function flush(): Promise<void> {
  for (let i = 0; i < 5; i += 1) await Promise.resolve();
}

test("validation runs once, PAR-15 after the last change", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    assert.equal(VALIDATE_DELAY_MS, 500);
    const calls: number[] = [];
    const results: number[] = [];
    const validator = new DebouncedValidator<number, number>({
      validate: async (draft) => {
        calls.push(draft);
        return draft * 10;
      },
      onResult: (result) => results.push(result),
    });
    validator.schedule(1);
    mock.timers.tick(300);
    validator.schedule(2);
    mock.timers.tick(499);
    assert.deepEqual(calls, []);
    assert.equal(validator.pending, true);
    mock.timers.tick(1);
    await flush();
    assert.deepEqual(calls, [2]);
    assert.deepEqual(results, [20]);
    assert.equal(validator.pending, false);
  } finally {
    mock.timers.reset();
  }
});

test("a result of an older draft is dropped", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const resolvers: ((value: number) => void)[] = [];
    const results: number[] = [];
    const validator = new DebouncedValidator<number, number>({
      validate: () => new Promise<number>((resolve) => resolvers.push(resolve)),
      onResult: (result) => results.push(result),
    });
    validator.schedule(1);
    mock.timers.tick(500);
    validator.schedule(2);
    mock.timers.tick(500);
    assert.equal(resolvers.length, 2);
    resolvers[1](2);
    resolvers[0](1);
    await flush();
    assert.deepEqual(results, [2]);
  } finally {
    mock.timers.reset();
  }
});

test("cancel drops a waiting validation; now validates at once", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const calls: number[] = [];
    const errors: unknown[] = [];
    const validator = new DebouncedValidator<number, number>({
      validate: async (draft) => {
        calls.push(draft);
        if (draft < 0) throw new Error("failed");
        return draft;
      },
      onResult: () => undefined,
      onError: (error) => errors.push(error),
    });
    validator.schedule(1);
    validator.cancel();
    mock.timers.tick(1000);
    await flush();
    assert.deepEqual(calls, []);
    validator.schedule(2);
    assert.equal(await validator.now(3), 3);
    mock.timers.tick(1000);
    await flush();
    assert.deepEqual(calls, [3]);
    validator.schedule(-1);
    mock.timers.tick(500);
    await flush();
    assert.equal(errors.length, 1);
  } finally {
    mock.timers.reset();
  }
});
