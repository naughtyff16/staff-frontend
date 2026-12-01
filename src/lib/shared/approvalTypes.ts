// Design review 25-Nov (D05): ONE name per approval type, used by Admin → Settings → Workflow (timer labels), My approvals
// (type filter, Type column, drawer) and anything else that names an approval type. Business-rule codes are kept apart
// in `rule` (shown in the Settings rule line), not inside the name, so no type carries a BR tag in its name.
export const APPROVAL_TYPE_DEFS: Record<string, { name: string; rule?: string }> = {
  ACCOUNT_UNLOCK: { name: 'Account unlock' },
  ACCREDITATION: { name: 'Accreditation' },
  ASSET_DISPOSAL: { name: 'Asset disposal' },
  CASH_BOND_WITHDRAWAL: { name: 'Cash bond withdrawal', rule: 'BR-14' },
  CHASSIS_TRANSFER: { name: 'Chassis transfer' },
  CONTRACT_APPROVAL: { name: 'Contract approval' },
  CONTRACT_TERMINATION: { name: 'Contract termination' },
  CROSS_BRANCH_RETURN: { name: 'Cross-branch return code', rule: 'BR-16' },
  DEMAND_LETTER: { name: 'Demand letter' },
  EWA_EXTENSION: { name: 'EWA extension', rule: 'BR-06' },
  EWALLET_SPECIAL: { name: 'E-wallet special transaction' },
  FORCE_INBOUND: { name: 'Force inbound', rule: 'BR-17' },
  GATE_OVERRIDE: { name: 'Credit gate override' },
  HOLD_LIFT: { name: 'Hold lift', rule: 'BR-03' },
  JOB_ORDER: { name: 'Job order confirmation' },
  LATE_ENCODING_CM: { name: 'Late encoding Credit Memo', rule: 'BR-05' },
  MEMO: { name: 'Credit / debit memo' },
  PAYMENT_REQUEST: { name: 'RFP / petty cash (PCV)', rule: 'BR-10' },
  PR_PO: { name: 'Purchase request / PO', rule: 'BR-09' },
  SETTING_CHANGE: { name: 'Setting change', rule: 'BR-18' },
  STOCK_ADJUSTMENT: { name: 'Stock adjustment' },
  STOCK_COUNT: { name: 'Stock count' },
  STOCK_TRANSFER: { name: 'Stock transfer' },
  USER_ACCESS: { name: 'User access' },
};

/** code → plain name. */
export const APPROVAL_TYPES: Record<string, string> = Object.fromEntries(Object.entries(APPROVAL_TYPE_DEFS).map(([k, v]) => [k, v.name]));

export const approvalTypeName = (code: string) => APPROVAL_TYPES[code] ?? code.replaceAll('_', ' ').toLowerCase().replace(/^./, (x) => x.toUpperCase());
