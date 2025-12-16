export type LoanStatus = 'Proceed with caution' | 'Action Required' | 'Batch Processed';

export interface Loan {
  id: string;
  applicantName: string;
  dateStr: string;
  statementPeriod: number;
  qualifiedIncome: number;
  status: LoanStatus;
  avatarUrl?: string;
}

export interface LoanStats {
  totalLoans: number;
  actionRequired: number;
  proceedWithCaution: number;
  batchProcessed: number;
  totalIncome: number;
}

export interface CreateLoanPayload {
  loanName: string;
  incomePeriod: number;
  additionalComments: string;
  files: UploadedFile[];
}

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
}
