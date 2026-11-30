// Confirmations: the signed record behind a confirmation number (December 2026).

import { APIResource } from '../core/resource';
import { APIPromise } from '../core/api-promise';
import { RequestOptions } from '../internal/request-options';
import { path } from '../internal/utils/path';

/**
 * Confirmation numbers: the signed record behind each answered check
 */
export class Confirmations extends APIResource {
  /**
   * The full record behind one of your confirmation numbers, with its signature
   * and `intact`, which says whether the record still matches it. A lookup is never
   * counted. A live key finds live records and a test key test ones; any other
   * number is a 404.
   *
   * @example
   * ```ts
   * const { data: record } = await client.confirmations.retrieve('VS-TEST-5DBG-PYSH-WD3E');
   * console.log(record.intact);
   * ```
   */
  retrieve(confirmationNumber: string, options?: RequestOptions): APIPromise<ConfirmationResponse> {
    return this._client.get(path`/confirmations/${confirmationNumber}`, options);
  }
}

/**
 * The signed record behind a confirmation number.
 */
export interface Confirmation {
  /**
   * The confirmation number, `VS-` (or `VS-TEST-` for a test key) and three groups of four.
   */
  confirmation_number: string;

  /**
   * When the number was issued (UTC, ISO 8601 with microseconds).
   */
  issued_at?: string | null;

  /**
   * Your account's id.
   */
  account_id?: number | null;

  /**
   * The checking request's id, as its `X-Request-Id` header gave it.
   */
  request_id?: string | null;

  /**
   * Whether a test key made the check.
   */
  test?: boolean | null;

  /**
   * `vat` or `eori`.
   */
  kind?: string | null;

  /**
   * The number checked, with its country code.
   */
  number?: string | null;

  /**
   * The requester VAT number sent with the check, if any.
   */
  requester_number?: string | null;

  /**
   * The answer: whether the number was valid.
   */
  valid?: boolean | null;

  /**
   * The company name as the answer gave it.
   */
  company_name?: string | null;

  /**
   * The company address as the answer gave it.
   */
  company_address?: string | null;

  /**
   * The official consultation number, when the check had one.
   */
  consultation_number?: string | null;

  /**
   * Which official service answered, such as `vies` or `gb`.
   */
  source?: string | null;

  /**
   * How the source was reached, where recorded.
   */
  method?: string | null;

  /**
   * The national register that answered, where one did.
   */
  register?: string | null;

  /**
   * The date of the register's copy that answered, where one did.
   */
  register_version?: string | null;

  /**
   * When the source gave the answer (UTC, ISO 8601 with microseconds).
   */
  source_answered_at?: string | null;

  /**
   * Whether the answer was served from a recent answer instead of a fresh call.
   */
  served_from_cache?: boolean | null;

  /**
   * The overall company details match result, when the check sent `match_` details.
   */
  match_result?: string | null;

  /**
   * The version of the signing key.
   */
  key_version?: number | null;

  /**
   * The record's format version.
   */
  format?: number | null;

  /**
   * Format 2: the salted digest of the account link.
   */
  account_commitment?: string | null;

  /**
   * Format 2: the salt of the account link (base64).
   */
  account_salt?: string | null;

  /**
   * Format 2: the salted digest of the company name and address.
   */
  company_digest?: string | null;

  /**
   * Format 2: the salt of the company details (base64); null once they were removed.
   */
  company_salt?: string | null;

  /**
   * The SHA-256 of the signed record (hex).
   */
  digest?: string | null;

  /**
   * The Ed25519 signature of the digest (base64).
   */
  signature?: string | null;

  /**
   * Whether the stored record still matches its signature.
   */
  intact?: boolean | null;
}

export interface ConfirmationResponse {
  code: number;

  data: Confirmation;

  success: boolean;
}

export declare namespace Confirmations {
  export { type Confirmation as Confirmation, type ConfirmationResponse as ConfirmationResponse };
}
