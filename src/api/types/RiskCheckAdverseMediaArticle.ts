import * as core from '../../core';
import { AdverseMediaArticleLevel, adverseMediaArticleLevel } from './AdverseMediaArticleLevel';

/**
 * A news article the search found.
 */
export interface RiskCheckAdverseMediaArticle {
  /** The article's headline. */
  title: string;
  /** The article's URL. */
  link: string;
  /** The publication's name. */
  source: string;
  /** Time at which the article was published, in ISO 8601. `null` when it isn't known. */
  published_at: string | null;
  /** A short extract from the article. */
  snippet: string;
  /** | Value | Meaning |
|---|---|
| `PASS` | It raises no concern. |
| `REVIEW` | Read it before you decide. |
| `FAIL` | It accuses the person of wrongdoing linked to fraud or financial crime. | */
  level: AdverseMediaArticleLevel;
  /** Why the article got its `level`. */
  reason: string;
}

/**
 * Cast schema for the RiskCheckAdverseMediaArticle model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const riskCheckAdverseMediaArticle = core.cast.identity<RiskCheckAdverseMediaArticle>();

/**
 * Cast schema for mapping API responses to the RiskCheckAdverseMediaArticle application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const riskCheckAdverseMediaArticleResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>([
      'title',
      'link',
      'source',
      'published_at',
      'snippet',
      'level',
      'reason',
    ]);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      title: raw['title'],
      link: raw['link'],
      source: raw['source'],
      published_at: raw['published_at'],
      snippet: raw['snippet'],
      level: raw['level'],
      reason: raw['reason'],
    };
  },
  ['title', 'link', 'source', 'published_at', 'snippet', 'level', 'reason'],
);

/**
 * Cast schema for mapping the RiskCheckAdverseMediaArticle application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const riskCheckAdverseMediaArticleRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      title: raw['title'],
      link: raw['link'],
      source: raw['source'],
      published_at: raw['published_at'],
      snippet: raw['snippet'],
      level: raw['level'],
      reason: raw['reason'],
    };
  },
  ['title', 'link', 'source', 'published_at', 'snippet', 'level', 'reason'],
);
