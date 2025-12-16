import React from 'react';
import '../../styles/SummaryCards.css';

interface SummaryCardsProps {
  totalLoans: number;
  loansThisWeek: number;
  onUploadClick: () => void;
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ 
  totalLoans, 
  loansThisWeek, 
  onUploadClick 
}) => {
  const [timePeriod, setTimePeriod] = React.useState<'week' | 'month' | 'year'>('week');
  
  // Random counts for demonstration
  const processed = Math.floor(totalLoans * 0.4);
  const inProgress = Math.floor(totalLoans * 0.35);
  const needAction = totalLoans - processed - inProgress;
  
  const processedPercent = (processed / totalLoans) * 100;
  const inProgressPercent = (inProgress / totalLoans) * 100;
  const needActionPercent = (needAction / totalLoans) * 100;

  // Calculate loans based on time period
  const getLoansCount = () => {
    switch(timePeriod) {
      case 'week':
        return loansThisWeek;
      case 'month':
        return Math.floor(loansThisWeek * 4.3);
      case 'year':
        return Math.floor(loansThisWeek * 52);
      default:
        return loansThisWeek;
    }
  };

  const getPeriodLabel = () => {
    switch(timePeriod) {
      case 'week':
        return 'This Week';
      case 'month':
        return 'This Month';
      case 'year':
        return 'This Year';
      default:
        return 'This Week';
    }
  };

  return (
    <div className="summary-cards">
      <div className="summary-card upload-cta-card">
        <div className="upload-cta-content">
          <div className="upload-icon-placeholder">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <p className="upload-cta-desc">Upload bank statements, tax forms and more</p>
        </div>
        <div className="card-footer">
          <button className="btn-primary" onClick={onUploadClick}>
            + Create New Loan
          </button>
        </div>
      </div>

      <div className="summary-card progress-card">
        <div className="card-header">
          <h3 className="card-title">Total Loans</h3>
        </div>
        <div className="card-body">
          <div className="progress-number">{totalLoans}</div>
          <div className="progress-bar-container">
            <div className="progress-bar processed" style={{ width: `${processedPercent}%` }}></div>
            <div className="progress-bar in-progress" style={{ width: `${inProgressPercent}%` }}></div>
            <div className="progress-bar need-action" style={{ width: `${needActionPercent}%` }}></div>
          </div>
          <div className="progress-legend">
            <span className="legend-item"><span className="legend-dot processed"></span>Processed ({processed})</span>
            <span className="legend-item"><span className="legend-dot in-progress"></span>In Progress ({inProgress})</span>
            <span className="legend-item"><span className="legend-dot need-action"></span>Need Action ({needAction})</span>
          </div>
        </div>
      </div>

      <div className="summary-card count-card">
        <div className="card-header">
          <h3 className="card-title">Loans {getPeriodLabel()}</h3>
          <select 
            className="period-filter"
            value={timePeriod}
            onChange={(e) => setTimePeriod(e.target.value as 'week' | 'month' | 'year')}
          >
            <option value="week">Week</option>
            <option value="month">Month</option>
            <option value="year">Year</option>
          </select>
        </div>
        <div className="card-body">
          <div className="count-number">{getLoansCount()}</div>
          <div className="count-change positive">
            <span className="change-icon">↗</span>
            <span className="change-text">+12% from last {timePeriod}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
