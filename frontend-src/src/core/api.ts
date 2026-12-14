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
export function fetchOverview(hass: Hass): Promise<OverviewResult> {
  return hass.callWS<OverviewResult>({ type: `${DOMAIN}/overview` });
}

/** One service with its draft data, deadlines and revision (IFC-15). */
export function fetchService(hass: Hass, serviceId: string): Promise<ServiceResult> {
  return hass.callWS<ServiceResult>({ type: `${DOMAIN}/service`, service_id: serviceId });
}

/** The language of the finding messages: the user's, not the system's. */
function language(hass: Hass): Record<string, string> {
  return hass.language ? { language: hass.language } : {};
}

/** The check of a draft without saving it (IFC-16). */
export function validateDraft(hass: Hass, serviceId: string, data: ServiceData): Promise<ValidateResult> {
  return hass.callWS<ValidateResult>({ type: `${DOMAIN}/validate`, service_id: serviceId, data, ...language(hass) });
}

/** Save a draft against the revision it was loaded at (IFC-17). */
export function saveDraft(
  hass: Hass,
  serviceId: string,
  data: ServiceData,
  revision: string,
): Promise<SaveResult> {
  return hass.callWS<SaveResult>({
    type: `${DOMAIN}/save`,
    service_id: serviceId,
    data,
    revision,
    ...language(hass),
  });
}

/** The household cost overview of a calendar year (IFC-19). */
export function fetchCosts(hass: Hass, year: number): Promise<CostsResult> {
  return hass.callWS<CostsResult>({ type: `${DOMAIN}/costs`, year, ...language(hass) });
}

/**
 * The comparison of an offer with the current contract (IFC-20). It stores
 * nothing; the offer is sent and forgotten (F-52, SEC-10).
 */
export function compareOffer(
  hass: Hass,
  serviceId: string,
  offer: Record<string, unknown>,
  consumption: number | null,
): Promise<unknown> {
  return hass.callWS<unknown>({
    type: `${DOMAIN}/compare_offer`,
    service_id: serviceId,
    offer,
    ...(consumption === null ? {} : { consumption }),
    ...language(hass),
  });
}

/**
 * The comparison of one bill of a contract with the integration's own
 * figures (IFC-25). It stores nothing; the bill is sent as in the draft or
 * as stored (SEC-11).
 */
export function compareBill(
  hass: Hass,
  serviceId: string,
  contractId: string,
  bill: Record<string, unknown>,
): Promise<unknown> {
  return hass.callWS<unknown>({
    type: `${DOMAIN}/compare_bill`,
    service_id: serviceId,
    contract_id: contractId,
    bill,
    ...language(hass),
  });
}

export function subscribeChanges(
  hass: Hass,
  callback: (message: ChangeMessage) => void,
): Promise<() => Promise<void> | void> {
  return hass.connection.subscribeMessage<ChangeMessage>(callback, { type: `${DOMAIN}/subscribe` });
}
