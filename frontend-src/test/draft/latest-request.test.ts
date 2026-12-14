import assert from "node:assert/strict";
import { mock, test } from "node:test";

import { LatestRequest, VALIDATE_DELAY_MS } from "../../src/draft/latest-request.ts";

async function flush(): Promise<void> {
  for (let i = 0; i < 5; i += 1) await Promise.resolve();
}

test("validation runs once, PAR-15 after the last change", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    assert.equal(VALIDATE_DELAY_MS, 500);
    const calls: number[] = [];
    const results: number[] = [];
    const validator = new LatestRequest<number, number>({
      request: async (draft) => {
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
    const validator = new LatestRequest<number, number>({
      request: () => new Promise<number>((resolve) => resolvers.push(resolve)),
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
    const validator = new LatestRequest<number, number>({
      request: async (draft) => {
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

test("a failed request is no answer: its input is sent again, an answered one is not (F-77)", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    let fail = true;
    const calls: string[] = [];
    const errors: unknown[] = [];
    const request = new LatestRequest<{ key: string }, string>({
      request: async (input) => {
        calls.push(input.key);
        if (fail) throw new Error("not_loaded");
        return input.key;
      },
      onResult: () => undefined,
      onError: (error) => errors.push(error),
      keyOf: (input) => input.key,
    });
    request.schedule({ key: "a" });
    mock.timers.tick(VALIDATE_DELAY_MS);
    await flush();
    assert.deepEqual(calls, ["a"]);
    assert.equal(errors.length, 1);
    assert.equal(request.answeredKey, "", "the failed input is not answered");
    fail = false;
    request.schedule({ key: "a" });
    mock.timers.tick(VALIDATE_DELAY_MS);
    await flush();
    assert.deepEqual(calls, ["a", "a"]);
    assert.equal(request.answeredKey, "a");
  } finally {
    mock.timers.reset();
  }
});

