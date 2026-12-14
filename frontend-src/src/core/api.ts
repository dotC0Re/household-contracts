/**
 * The panel's commands over Home Assistant's websocket and the text of a
 * failed command. The panel talks to nothing else.
 *
 * Spec: IFC-14 to IFC-20, IFC-25, SEC-08 to SEC-11, U-28.
 */

import type { Translate } from "./i18n.ts";
import type { CostsResult } from "../features/costs/costs.ts";
import type {
  ChangeMessage,
  OverviewResult,
  SaveResult,
  ServiceData,
  ServiceResult,
  ValidateResult,
} from "./types.ts";

/** The part of Home Assistant's `hass` object the panel uses. */
export interface Hass {
  language?: string;
  locale?: { language?: string };
  user?: { is_admin?: boolean };
  config?: { currency?: string };
  callWS<T>(message: Record<string, unknown>): Promise<T>;
  connection: {
    subscribeMessage<T>(callback: (message: T) => void, message: Record<string, unknown>): Promise<() => Promise<void> | void>;
    /** Home Assistant's connection fires "ready" when it has connected again. */
    addEventListener?(type: "ready", listener: () => void): void;
    removeEventListener?(type: "ready", listener: () => void): void;
  };
  loadBackendTranslation?(
    category: string,
    integration?: string | string[],
    configFlow?: boolean,
  ): Promise<(key: string, values?: Record<string, string | number>) => string>;
  localize?(key: string, values?: Record<string, string | number>): string;
}

/**
 * What the pages need of `hass` (CFG-08, review U-23): the commands, the
 * connection for the change subscription, and the user's language for the
 * finding messages. The panel hands its pages this narrow object instead of
 * `hass`, and a new one only when one of these changes, so the pages are not
 * updated on every state change of Home Assistant.
 */
export type Ws = Pick<Hass, "callWS" | "connection" | "language">;

/**
 * The pages' `Ws` for the `hass` of now: its connection and language, and
 * commands sent through whichever `hass` is newest when they are sent.
 */
export function pageWs(current: () => Hass): Ws {
  const hass = current();
  return {
    callWS: <T>(message: Record<string, unknown>) => current().callWS<T>(message),
    connection: hass.connection,
    language: hass.language,
  };
}

export const DOMAIN = "household_contracts";

/** An error of a command: Home Assistant gives `code` and `message`. */
export interface CommandError {
  code?: string;
  message?: string;
  translation_key?: string;
}

/**
 * The error code of a failed command: its `code`, the stable part of the
 * interface. The translation key may differ from it (`not_loaded` has the key
 * `hub_not_loaded`), so it is never used to tell errors apart.
 */
export function errorCode(error: unknown): string {
  const code = (error as CommandError | null)?.code;
  return typeof code === "string" && code !== "" ? code : "unknown_error";
}

/**
 * Error codes of the commands with a text of their own, `error.<code>`:
 * those of the integration (IFC-14 to IFC-20, IFC-25, PAR-07) and Home
 * Assistant's `unauthorized`.
 */
export const COMMAND_ERRORS = [
  "not_loaded",
  "stale",
  "unknown_service",
  "unknown_contract",
  "year_out_of_range",
  "offer_not_possible",
  "meter_unreadable",
  "scale_not_possible",
  "calculation_failed",
  "import_limit",
  "unauthorized",
] as const;

/** Texts of a view that replace the general ones: text keys by code, and one for other codes. */
export interface ErrorTexts {
  codes?: Record<string, string>;
  other?: string;
}

/** The text keys `<prefix>.<code>` of `codes` and `<prefix>.other`, as a view's own error texts. */
export function errorTexts(prefix: string, codes: readonly string[]): ErrorTexts {
  return { codes: Object.fromEntries(codes.map((code) => [code, `${prefix}.${code}`])), other: `${prefix}.other` };
}

/**
 * The text of a failed command in the user's language (U-28): the view's own
 * text for its code, else the panel's `error.<code>`, else the "other" text
 * with the message. Only that last case shows the message, which is English,
 * because no text of the panel knows the code.
 */
export function describeError(
  error: unknown,
  t: Translate,
  own: ErrorTexts = {},
): string {
  const code = errorCode(error);
  const key = own.codes?.[code];
  if (key) return t(key);
  if ((COMMAND_ERRORS as readonly string[]).includes(code)) return t(`error.${code}`);
  return t(own.other ?? "error.other", { message: errorMessage(error) });
}

/** The message of a failed command. */
export function errorMessage(error: unknown): string {
  const value = error as CommandError | null;
  return value?.message ?? String(error);
}

// Two ways to type an answer, on purpose (U-15). The overview, service,
// validate, save and costs answers are typed as the backend of the same
// release sends them: panel and backend ship together, and their readers
// (`readBalance`, `normalizeCosts`) still read each amount through `num` and
// fall back on a missing field. The two comparisons return `unknown`: their
// answer is either a result or findings, and grew with each release, so
// `readOfferComparison` and `readBillComparison` read it field by field in
// one place each.

/** The services with their current price, next deadline and balance (IFC-14). */
export function fetchOverview(ws: Ws): Promise<OverviewResult> {
  return ws.callWS<OverviewResult>({ type: `${DOMAIN}/overview` });
}

/** One service with its draft data, deadlines and revision (IFC-15). */
export function fetchService(ws: Ws, serviceId: string): Promise<ServiceResult> {
  return ws.callWS<ServiceResult>({ type: `${DOMAIN}/service`, service_id: serviceId });
}

/** The language of the finding messages: the user's, not the system's. */
function language(ws: Ws): Record<string, string> {
  return ws.language ? { language: ws.language } : {};
}

/** The check of a draft without saving it (IFC-16). */
export function validateDraft(ws: Ws, serviceId: string, data: ServiceData): Promise<ValidateResult> {
  return ws.callWS<ValidateResult>({ type: `${DOMAIN}/validate`, service_id: serviceId, data, ...language(ws) });
}

/** Save a draft against the revision it was loaded at (IFC-17). */
export function saveDraft(
  ws: Ws,
  serviceId: string,
  data: ServiceData,
  revision: string,
): Promise<SaveResult> {
  return ws.callWS<SaveResult>({
    type: `${DOMAIN}/save`,
    service_id: serviceId,
    data,
    revision,
    ...language(ws),
  });
}

/** The household cost overview of a calendar year (IFC-19). */
export function fetchCosts(ws: Ws, year: number): Promise<CostsResult> {
  return ws.callWS<CostsResult>({ type: `${DOMAIN}/costs`, year, ...language(ws) });
}

/**
 * The comparison of an offer with the current contract (IFC-20). It stores
 * nothing; the offer is sent and forgotten (F-52, SEC-10).
 */
export function compareOffer(
  ws: Ws,
  serviceId: string,
  offer: Record<string, unknown>,
  consumption: number | null,
): Promise<unknown> {
  return ws.callWS<unknown>({
    type: `${DOMAIN}/compare_offer`,
    service_id: serviceId,
    offer,
    ...(consumption === null ? {} : { consumption }),
    ...language(ws),
  });
}

/**
 * The comparison of one bill of a contract with the integration's own
 * figures (IFC-25). It stores nothing; the bill is sent as in the draft or
 * as stored (SEC-11).
 */
export function compareBill(
  ws: Ws,
  serviceId: string,
  contractId: string,
  bill: Record<string, unknown>,
): Promise<unknown> {
  return ws.callWS<unknown>({
    type: `${DOMAIN}/compare_bill`,
    service_id: serviceId,
    contract_id: contractId,
    bill,
    ...language(ws),
  });
}

export function subscribeChanges(
  ws: Ws,
  callback: (message: ChangeMessage) => void,
): Promise<() => Promise<void> | void> {
  return ws.connection.subscribeMessage<ChangeMessage>(callback, { type: `${DOMAIN}/subscribe` });
}
