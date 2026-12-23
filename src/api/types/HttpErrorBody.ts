import * as core from '../../core';

export const httpErrorBody = core.cast.identity<HttpErrorBody>();

export interface HttpErrorBody {
  status_code: number;
  code: string;
  message: string;
  param?: string;
}

export const httpErrorBodyResponse = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    const __declaredKeys = new Set<string>(['status_code', 'code', 'message', 'param']);
    const __extras: { [key: string]: unknown } = {};
    for (const __key of globalThis.Object.keys(raw as object)) {
      if (!__declaredKeys.has(__key)) {
        __extras[__key] = (raw as { [key: string]: unknown })[__key];
      }
    }
    return {
      ...__extras,
      status_code: raw['status_code'],
      code: raw['code'],
      message: raw['message'],
      param: raw['param'],
    };
  },
  ['status_code', 'code', 'message'],
);

export const httpErrorBodyRequest = core.cast.object(
  (raw: any): any => {
    if (raw === null || raw === undefined) {
      return raw;
    }
    return {
      status_code: raw['status_code'],
      code: raw['code'],
      message: raw['message'],
      param: raw['param'],
    };
  },
  ['status_code', 'code', 'message'],
);
