import * as core from '../../core';

export const ArtefactPurposeName = {
  FaceScan: 'FACE_SCAN',
  DigitalIdDocument: 'DIGITAL_ID_DOCUMENT',
  DigitalIdPhoto: 'DIGITAL_ID_PHOTO',
  Logo: 'LOGO',
  EvidenceDocument: 'EVIDENCE_DOCUMENT',
  LivenessScan: 'LIVENESS_SCAN',
  VerificationReport: 'VERIFICATION_REPORT',
} as const;

export type ArtefactPurposeName = (typeof ArtefactPurposeName)[keyof typeof ArtefactPurposeName];

export const artefactPurposeName = core.cast.identity<ArtefactPurposeName>();
