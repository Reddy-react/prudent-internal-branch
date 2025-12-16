import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { fetchLoans, fetchStats, setSearchQuery, setStatusFilter } from '../../store/loansSlice';
import { LoanStatus } from '../../types/Loan';
import Header from '../../components/Header/Header';
import SummaryCards from '../../components/Dashboard/SummaryCards';
import LoanTable from '../../components/Dashboard/LoanTable';
import '../../styles/Dashboard.css';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { filteredLoans, stats, loading, searchQuery, statusFilter } = useAppSelector(
    (state) => state.loans
  );

  const [localSearchQuery, setLocalSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  useEffect(() => {
    dispatch(fetchStats());
    dispatch(fetchLoans(''));
  }, [dispatch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearchQuery !== searchQuery) {
        dispatch(setSearchQuery(localSearchQuery));
        dispatch(fetchLoans(localSearchQuery));
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [localSearchQuery, searchQuery, dispatch]);

  const handleStatusFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setStatusFilter(e.target.value as LoanStatus | 'All'));
  };

  const loansThisWeek = filteredLoans.filter(loan => {
    const loanDate = new Date(loan.dateStr);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return loanDate >= weekAgo;
  }).length;

  // Pagination logic
  const totalPages = Math.ceil(filteredLoans.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const endIndex = startIndex + rowsPerPage;
  const paginatedLoans = filteredLoans.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleRowsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setRowsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  return (
    <>
      <Header />
      <div className="dashboard">
        <SummaryCards 
          totalLoans={stats?.totalLoans || 0}
          loansThisWeek={loansThisWeek}
          onUploadClick={() => navigate('/create-loan')}
        />

        <div className="analysed-loans-section">
          <div className="section-header">
            <h2 className="section-title">Analysed Loans</h2>
            
            <div className="section-actions">
              <div className="search-container">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search loans..."
                  value={localSearchQuery}
                  onChange={(e) => setLocalSearchQuery(e.target.value)}
                />
              </div>
              
              <select
                className="filter-select"
                value={statusFilter}
                onChange={handleStatusFilterChange}
              >
                <option value="All">All Status</option>
                <option value="Action Required">Action Required</option>
                <option value="Proceed with caution">Proceed with Caution</option>
                <option value="Batch Processed">Batch Processed</option>
              </select>

              <button className="see-all-btn">
                See All →
              </button>
            </div>
          </div>

          <LoanTable loans={paginatedLoans} loading={loading} />

          <div className="pagination">
            <div className="pagination-left">
              <span className="rows-label">Rows per page:</span>
              <select className="rows-select" value={rowsPerPage} onChange={handleRowsPerPageChange}>
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
              </select>
            </div>
            <div className="pagination-center">
              <button 
                className="pagination-btn" 
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                ❮
              </button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }
                return (
                  <button
                    key={pageNum}
                    className={`pagination-btn ${currentPage === pageNum ? 'active' : ''}`}
                    onClick={() => handlePageChange(pageNum)}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button 
                className="pagination-btn" 
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                ❯
              </button>
            </div>
            <div className="pagination-right">
              <span className="pagination-info">{startIndex + 1}-{Math.min(endIndex, filteredLoans.length)} of {filteredLoans.length}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
