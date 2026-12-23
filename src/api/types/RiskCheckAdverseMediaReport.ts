import * as core from '../../core';
import { AdverseMediaState, adverseMediaState } from './AdverseMediaState';
import {
  RiskCheckAdverseMediaArticle,
  riskCheckAdverseMediaArticle,
  riskCheckAdverseMediaArticleRequest,
  riskCheckAdverseMediaArticleResponse,
} from './RiskCheckAdverseMediaArticle';

/**
 * The `ADVERSE_MEDIA` result.
 */
export interface RiskCheckAdverseMediaReport {
  /** | Value | Meaning |
|---|---|
| `PASS` | No article raises a concern. |
| `REVIEW` | An article has `level` `REVIEW`, and none has `FAIL`. |
| `FAIL` | An article has `level` `FAIL`. |
| `NOT_PERFORMED` | The search couldn't run. | */
  state: AdverseMediaState;
  /** Every article the search found. */
  articles: RiskCheckAdverseMediaArticle[];
}

/**
 * Cast schema for the RiskCheckAdverseMediaReport model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const riskCheckAdverseMediaReport = core.cast.identity<RiskCheckAdverseMediaReport>();

/**
 * Cast schema for mapping API responses to the RiskCheckAdverseMediaReport application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const riskCheckAdverseMediaReportResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['state', 'articles']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      state: raw['state'],
      articles: Array.isArray(raw['articles'])
        ? (raw['articles'] as any[]).map((v: any) =>
            v == null ? v : riskCheckAdverseMediaArticleResponse.parse(v),
          )
        : (raw['articles'] as any),
    };
  },
  ['state', 'articles'],
);

/**
 * Cast schema for mapping the RiskCheckAdverseMediaReport application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const riskCheckAdverseMediaReportRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      state: raw['state'],
      articles: Array.isArray(raw['articles'])
        ? (raw['articles'] as any[]).map((v: any) =>
            v == null ? v : riskCheckAdverseMediaArticleRequest.parse(v),
          )
        : (raw['articles'] as any),
    };
  },
  ['state', 'articles'],
);
