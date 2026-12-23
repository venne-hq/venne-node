import * as core from '../../core';
import { DeletedResponseDeleted, deletedResponseDeleted } from './DeletedResponseDeleted';

/**
 * An erased object.
 */
export interface DeletedResponse {
  /** The ID of the erased object, with its prefix. */
  id: string;
  /** Always `true`. */
  deleted: DeletedResponseDeleted;
}

export namespace DeletedResponse {
  export type Deleted = DeletedResponseDeleted;
}

/**
 * Cast schema for the DeletedResponse model — a bare identity (see cast.ts): this
 * export is never itself used for wire<->app rename, only referenced by name from other files.
 */
export const deletedResponse = core.cast.identity<DeletedResponse>();

/**
 * Cast schema for mapping API responses to the DeletedResponse application shape.
 * Renames wire keys to idiomatic property names; performs no validation (see cast.ts).
 */
export const deletedResponseResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['id', 'deleted']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return { ...__extras, id: raw['id'], deleted: raw['deleted'] };
  },
  ['id', 'deleted'],
);

/**
 * Cast schema for mapping the DeletedResponse application shape to API requests.
 * Renames idiomatic property names back to wire keys; performs no validation (see cast.ts).
 */
export const deletedResponseRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return { id: raw['id'], deleted: raw['deleted'] };
  },
  ['id', 'deleted'],
);
