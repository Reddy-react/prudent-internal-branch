import React from 'react';
import { NavLink } from 'react-router-dom';
import '../../styles/Sidebar.css';

interface ActiveTicket {
  loanCode: string;
  id: string;
  date: string;
  priority: 'high' | 'medium' | 'low';
}

const Sidebar: React.FC = () => {
  const activeTickets: ActiveTicket[] = [
    { loanCode: 'LOAN#3456', id: 'ID: 001', date: '15 Dec 2025', priority: 'high' },
    { loanCode: 'LOAN#3457', id: 'ID: 002', date: '14 Dec 2025', priority: 'medium' },
  ];

  const getPriorityColor = (priority: string): string => {
    switch (priority) {
      case 'high':
        return '#ef4444';
      case 'medium':
        return '#f59e0b';
      case 'low':
        return '#10b981';
      default:
        return '#6b7280';
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <span className="logo-gradient">P</span>
        </div>
        <h2 className="logo-text">Prudent AI</h2>
      </div>

      <nav className="sidebar-nav">
        <NavLink 
          to="/" 
          className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
          end
        >
          <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          <span>Dashboard</span>
        </NavLink>

        <NavLink 
          to="/create-loan" 
          className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
        >
          <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Create New Loan</span>
        </NavLink>

        <NavLink 
          to="/analysed-loans" 
          className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
        >
          <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <span>Analysed Loans</span>
        </NavLink>

        <NavLink 
          to="/requests" 
          className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
        >
          <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span>Requests</span>
        </NavLink>

        <NavLink 
          to="/documents" 
          className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}
        >
          <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
          </svg>
          <span>Documents</span>
        </NavLink>
      </nav>

      <div className="active-tickets">
        <h3 className="tickets-header">Active Tickets</h3>
        <div className="tickets-list">
          {activeTickets.map((ticket, index) => (
            <div key={index} className="ticket-item">
              <div className="ticket-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div className="ticket-content">
                <div className="ticket-header">
                  <span className="ticket-loan-code">{ticket.loanCode}</span>
                  <span 
                    className="ticket-priority" 
                    style={{ backgroundColor: getPriorityColor(ticket.priority) }}
                  ></span>
                </div>
                <div className="ticket-meta">
                  <span className="ticket-id">{ticket.id}</span>
                  <span className="ticket-separator">•</span>
                  <span className="ticket-date">{ticket.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
