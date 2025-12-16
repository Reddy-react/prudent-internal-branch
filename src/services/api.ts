import { Loan, LoanStats, CreateLoanPayload } from '../types/Loan';

// Mock data
const mockLoans: Loan[] = [
  {
    id: 'LN-001',
    applicantName: 'LOAN#001',
    dateStr: '2024-12-01',
    statementPeriod: 12,
    qualifiedIncome: 85000,
    status: 'Action Required'
  },
  {
    id: 'LN-002',
    applicantName: 'LOAN#002',
    dateStr: '2024-12-03',
    statementPeriod: 24,
    qualifiedIncome: 120000,
    status: 'Batch Processed'
  },
  {
    id: 'LN-003',
    applicantName: 'LOAN#003',
    dateStr: '2024-12-05',
    statementPeriod: 12,
    qualifiedIncome: 75000,
    status: 'Proceed with caution'
  },
  {
    id: 'LN-004',
    applicantName: 'LOAN#004',
    dateStr: '2024-12-08',
    statementPeriod: 36,
    qualifiedIncome: 95000,
    status: 'Action Required'
  },
  {
    id: 'LN-005',
    applicantName: 'LOAN#005',
    dateStr: '2024-12-10',
    statementPeriod: 24,
    qualifiedIncome: 110000,
    status: 'Batch Processed'
  },
  {
    id: 'LN-006',
    applicantName: 'LOAN#006',
    dateStr: '2024-12-12',
    statementPeriod: 12,
    qualifiedIncome: 68000,
    status: 'Proceed with caution'
  },
  {
    id: 'LN-007',
    applicantName: 'LOAN#007',
    dateStr: '2024-12-13',
    statementPeriod: 24,
    qualifiedIncome: 92000,
    status: 'Action Required'
  },
  {
    id: 'LN-008',
    applicantName: 'LOAN#008',
    dateStr: '2024-12-14',
    statementPeriod: 12,
    qualifiedIncome: 78000,
    status: 'Batch Processed'
  },
  {
    id: 'LN-009',
    applicantName: 'LOAN#009',
    dateStr: '2024-12-02',
    statementPeriod: 36,
    qualifiedIncome: 105000,
    status: 'Action Required'
  },
  {
    id: 'LN-010',
    applicantName: 'LOAN#010',
    dateStr: '2024-12-04',
    statementPeriod: 24,
    qualifiedIncome: 88000,
    status: 'Batch Processed'
  },
  {
    id: 'LN-011',
    applicantName: 'LOAN#011',
    dateStr: '2024-12-06',
    statementPeriod: 12,
    qualifiedIncome: 72000,
    status: 'Proceed with caution'
  },
  {
    id: 'LN-012',
    applicantName: 'LOAN#012',
    dateStr: '2024-12-07',
    statementPeriod: 24,
    qualifiedIncome: 98000,
    status: 'Action Required'
  },
  {
    id: 'LN-013',
    applicantName: 'LOAN#013',
    dateStr: '2024-12-09',
    statementPeriod: 36,
    qualifiedIncome: 115000,
    status: 'Batch Processed'
  },
  {
    id: 'LN-014',
    applicantName: 'LOAN#014',
    dateStr: '2024-12-11',
    statementPeriod: 12,
    qualifiedIncome: 65000,
    status: 'Proceed with caution'
  },
  {
    id: 'LN-015',
    applicantName: 'LOAN#015',
    dateStr: '2024-12-15',
    statementPeriod: 24,
    qualifiedIncome: 102000,
    status: 'Action Required'
  }
];

let loansDatabase = [...mockLoans];

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const getLoans = async (searchQuery?: string): Promise<Loan[]> => {
  await delay(500);
  
  if (!searchQuery || searchQuery.trim() === '') {
    return loansDatabase;
  }
  
  const query = searchQuery.toLowerCase();
  return loansDatabase.filter(loan => 
    loan.applicantName.toLowerCase().includes(query) ||
    loan.id.toLowerCase().includes(query)
  );
};

export const getLoanStats = async (): Promise<LoanStats> => {
  await delay(300);
  
  const stats: LoanStats = {
    totalLoans: loansDatabase.length,
    actionRequired: loansDatabase.filter(l => l.status === 'Action Required').length,
    proceedWithCaution: loansDatabase.filter(l => l.status === 'Proceed with caution').length,
    batchProcessed: loansDatabase.filter(l => l.status === 'Batch Processed').length,
    totalIncome: loansDatabase.reduce((sum, loan) => sum + loan.qualifiedIncome, 0)
  };
  
  return stats;
};

export const createLoan = async (payload: CreateLoanPayload): Promise<Loan> => {
  // Simulate 9 second upload
  await delay(9000);
  
  const newLoan: Loan = {
    id: `LN-${String(loansDatabase.length + 1).padStart(3, '0')}`,
    applicantName: `LOAN#${String(loansDatabase.length + 1).padStart(3, '0')}`,
    dateStr: new Date().toISOString().split('T')[0],
    statementPeriod: payload.incomePeriod,
    qualifiedIncome: Math.floor(Math.random() * 50000) + 60000,
    status: 'Action Required'
  };
  
  loansDatabase.unshift(newLoan);
  return newLoan;
};
