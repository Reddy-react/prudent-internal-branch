import React from 'react';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import { fetchLoans } from '../../store/loansSlice';
import Header from '../../components/Header/Header';
import '../../styles/AnalysedLoans.css';

const AnalysedLoans: React.FC = () => {
  const dispatch = useAppDispatch();
  const { loans, loading } = useAppSelector((state) => state.loans);

  React.useEffect(() => {
    dispatch(fetchLoans(''));
  }, [dispatch]);

  const analysedLoans = loans.filter(loan => 
    loan.status === 'Batch Processed' || loan.status === 'Action Required'
  );

  return (
    <div className="analysed-loans-page">
      <Header />
      <div className="page-content">
        <div className="page-header">
          <h1>Analysed Loans</h1>
          <p className="page-subtitle">View all processed loan applications</p>
        </div>

        {loading ? (
          <div className="loading-state">Loading analysed loans...</div>
        ) : (
          <div className="loans-grid">
            {analysedLoans.map(loan => (
              <div key={loan.id} className="loan-card">
                <div className="loan-card-header">
                  <h3>{loan.applicantName}</h3>
                  <span className={`status-badge ${loan.status.toLowerCase().replace(/\s+/g, '-')}`}>
                    {loan.status}
                  </span>
                </div>
                <div className="loan-card-body">
                  <div className="loan-detail">
                    <span className="detail-label">Qualified Income</span>
                    <span className="detail-value">${loan.qualifiedIncome.toLocaleString()}</span>
                  </div>
                  <div className="loan-detail">
                    <span className="detail-label">Statement Period</span>
                    <span className="detail-value">{loan.statementPeriod} months</span>
                  </div>
                  <div className="loan-detail">
                    <span className="detail-label">Application Date</span>
                    <span className="detail-value">{loan.dateStr}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalysedLoans;
