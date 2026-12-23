import * as core from '../../core';

export const SessionSupportingDocumentDetailsType = {
  Payslip: 'PAYSLIP',
  PensionAnnualStatement: 'PENSION_ANNUAL_STATEMENT',
  BenefitsLetter: 'BENEFITS_LETTER',
  HmppsLetter: 'HMPPS_LETTER',
  PayeTaxSummary: 'PAYE_TAX_SUMMARY',
  NhsLetter: 'NHS_LETTER',
  BankStatement: 'BANK_STATEMENT',
  CreditCardStatement: 'CREDIT_CARD_STATEMENT',
  MortgageStatement: 'MORTGAGE_STATEMENT',
  UtilityBill: 'UTILITY_BILL',
  MobilePhoneBill: 'MOBILE_PHONE_BILL',
} as const;

export type SessionSupportingDocumentDetailsType =
  (typeof SessionSupportingDocumentDetailsType)[keyof typeof SessionSupportingDocumentDetailsType];

export const sessionSupportingDocumentDetailsType =
  core.cast.identity<SessionSupportingDocumentDetailsType>();
