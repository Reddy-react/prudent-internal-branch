import React from 'react';
import { Loan, LoanStatus } from '../../types/Loan';
import '../../styles/LoanTable.css';

interface LoanTableProps {
  loans: Loan[];
  loading?: boolean;
}

const getStatusBadgeClass = (status: LoanStatus): string => {
  switch (status) {
    case 'Action Required':
      return 'status-badge-danger';
    case 'Proceed with caution':
      return 'status-badge-warning';
    case 'Batch Processed':
      return 'status-badge-success';
    default:
      return '';
  }
};

const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0
  }).format(amount);
};

const LoanTable: React.FC<LoanTableProps> = ({ loans, loading = false }) => {
  if (loading) {
    return (
      <div className="loan-table-loading">
        <div className="spinner"></div>
        <p>Loading loans...</p>
      </div>
    );
  }

  if (loans.length === 0) {
    return (
      <div className="loan-table-empty">
        <p>No loans found</p>
      </div>
    );
  }

  return (
    <div className="loan-table-container">
      <table className="loan-table">
        <thead>
          <tr>
            <th>Loan Name</th>
            <th>Statement Period</th>
            <th>Qualified Income</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {loans.map((loan) => (
            <tr key={loan.id}>
              <td>
                <div className="loan-name-cell">
                  <div className="user-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div className="loan-info">
                    <div className="loan-applicant">LOAN#{loan.id.replace('LN-', '')}</div>
                    <div className="loan-meta">
                      {loan.id} • {new Date(loan.dateStr).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </td>
              <td>{loan.statementPeriod} months</td>
              <td className="loan-income">{formatCurrency(loan.qualifiedIncome)}</td>
              <td>
                <span className={`status-badge ${getStatusBadgeClass(loan.status)}`}>
                  {loan.status}
                </span>
              </td>
              <td>
                <button className="action-button">View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LoanTable;
