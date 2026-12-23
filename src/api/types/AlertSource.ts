import * as core from '../../core';

export const AlertSource = {
  Aml: 'AML',
  Fraud: 'FRAUD',
} as const;

export type AlertSource = (typeof AlertSource)[keyof typeof AlertSource];

export const alertSource = core.cast.identity<AlertSource>();
