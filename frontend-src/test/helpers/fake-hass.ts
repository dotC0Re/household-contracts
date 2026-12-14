/**
 * A fake of Home Assistant's `hass` for the element and controller tests: it
 * records every command, answers each command type with a scripted value,
 * function or error, can hold an answer until the test releases it, and
 * delivers change messages to the subscriptions (IFC-18).
 */

import type { Hass } from "../../src/core/api.ts";

type Message = Record<string, unknown>;
type Answer = unknown | ((message: Message) => unknown);

/** A promise with its resolve and reject, for answers the test releases later. */
export interface Deferred<T> {
  promise: Promise<T>;
  resolve(value: T): void;
  reject(error: unknown): void;
}

export function defer<T>(): Deferred<T> {
  let resolve!: (value: T) => void;
  let reject!: (error: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

/** A command error as Home Assistant's websocket gives it. */
export function commandError(code: string, translationKey = code, message = `English text of ${code}`): Message {
  return { code, message, translation_key: translationKey, translation_domain: "household_contracts" };
}

export class FakeHass implements Hass {
  language = "en";
  locale = { language: "en" };
  user = { is_admin: true };
  config = { currency: "EUR" };
  /** Every command sent, in order. */
  readonly sent: Message[] = [];
  /** Subscriptions of IFC-18 that are open. */
  readonly subscribers = new Set<(message: unknown) => void>();
  /** Errors for the next subscription attempts, in order. */
  readonly subscribeErrors: unknown[] = [];
  subscribeCalls = 0;
  private readonly answers = new Map<string, Answer>();
  private readonly errors = new Map<string, unknown>();
  private readonly held = new Map<string, Deferred<unknown>[]>();

  /** Answer every command `type` (without the domain) with `answer`, a value or a function of the message. */
  answer(type: string, answer: (message: Message) => unknown): this;
  answer(type: string, answer: unknown): this;
  answer(type: string, answer: Answer): this {
    this.errors.delete(type);
    this.answers.set(type, answer);
    return this;
  }

  /** Fail every command `type` with `error`. */
  fail(type: string, error: unknown): this {
    this.errors.set(type, error);
    return this;
  }

  /** Hold the answers of `type` until the test resolves them; returns the list it fills. */
  hold(type: string): Deferred<unknown>[] {
    const list: Deferred<unknown>[] = [];
    this.held.set(type, list);
    return list;
  }

  /** Answer `type` at once again. */
  release(type: string): void {
    this.held.delete(type);
  }

  /** The commands of one type that were sent. */
  calls(type: string): Message[] {
    return this.sent.filter((m) => m.type === `household_contracts/${type}`);
  }

  callWS<T>(message: Message): Promise<T> {
    this.sent.push(message);
    const type = String(message.type).replace(/^household_contracts\//, "");
    const held = this.held.get(type);
    if (held) {
      const deferred = defer<unknown>();
      held.push(deferred);
      return deferred.promise as Promise<T>;
    }
    if (this.errors.has(type)) return Promise.reject(this.errors.get(type));
    const answer = this.answers.get(type);
    try {
      const value = typeof answer === "function" ? (answer as (m: Message) => unknown)(message) : answer;
      return Promise.resolve(structuredClone(value) as T);
    } catch (error) {
      return Promise.reject(error);
    }
  }

  private readonly readyListeners = new Set<() => void>();

  connection = {
    addEventListener: (type: string, listener: () => void) => {
      if (type === "ready") this.readyListeners.add(listener);
    },
    removeEventListener: (type: string, listener: () => void) => {
      if (type === "ready") this.readyListeners.delete(listener);
    },
    subscribeMessage: async <T>(callback: (message: T) => void, message: Message) => {
      this.sent.push(message);
      this.subscribeCalls += 1;
      if (this.subscribeErrors.length > 0) throw this.subscribeErrors.shift();
      const listener = callback as (message: unknown) => void;
      this.subscribers.add(listener);
      return () => {
        this.subscribers.delete(listener);
      };
    },
  };

  /** The websocket connected again, as Home Assistant's connection reports it ("ready"). */
  reconnect(): void {
    for (const listener of this.readyListeners) listener();
  }

  /** Deliver a change message of IFC-18 to every subscription. */
  emit(serviceId: string, revision: string | null): void {
    for (const listener of this.subscribers) listener({ service_id: serviceId, revision });
  }

  /** A copy with the same script, as Home Assistant hands a new object on every state change. */
  next(): FakeHass {
    const copy = Object.create(this) as FakeHass;
    return copy;
  }
}
