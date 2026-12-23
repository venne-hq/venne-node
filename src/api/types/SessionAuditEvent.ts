import * as core from '../../core';

export const SessionAuditEvent = {
  SessionCreated: 'SESSION_CREATED',
  SessionSubmitted: 'SESSION_SUBMITTED',
  SessionDecided: 'SESSION_DECIDED',
  SessionReviewed: 'SESSION_REVIEWED',
} as const;

export type SessionAuditEvent = (typeof SessionAuditEvent)[keyof typeof SessionAuditEvent];

export const sessionAuditEvent = core.cast.identity<SessionAuditEvent>();
