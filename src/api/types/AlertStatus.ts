import * as core from '../../core';

export const AlertStatus = {
  New: 'NEW',
  Reviewed: 'REVIEWED',
} as const;

export type AlertStatus = (typeof AlertStatus)[keyof typeof AlertStatus];

export const alertStatus = core.cast.identity<AlertStatus>();
