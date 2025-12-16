import React from 'react';
import Header from '../../components/Header/Header';
import '../../styles/Requests.css';

interface Request {
  id: string;
  type: string;
  borrowerName: string;
  requestDate: string;
  status: 'pending' | 'processing' | 'completed';
  priority: 'high' | 'medium' | 'low';
}

const Requests: React.FC = () => {
  const [requests] = React.useState<Request[]>([
    {
      id: 'REQ001',
      type: 'Document Resubmission',
      borrowerName: 'John Smith',
      requestDate: '2024-01-15',
      status: 'pending',
      priority: 'high'
    },
    {
      id: 'REQ002',
      type: 'Additional Information',
      borrowerName: 'Sarah Johnson',
      requestDate: '2024-01-14',
      status: 'processing',
      priority: 'medium'
    },
    {
      id: 'REQ003',
      type: 'Clarification',
      borrowerName: 'Michael Brown',
      requestDate: '2024-01-13',
      status: 'completed',
      priority: 'low'
    }
  ]);

  return (
    <div className="requests-page">
      <Header />
      <div className="page-content">
        <div className="page-header">
          <h1>Requests</h1>
          <p className="page-subtitle">Manage all loan-related requests</p>
        </div>

        <div className="requests-table-container">
          <table className="requests-table">
            <thead>
              <tr>
                <th>Request ID</th>
                <th>Type</th>
                <th>Borrower Name</th>
                <th>Request Date</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(request => (
                <tr key={request.id}>
                  <td className="request-id">{request.id}</td>
                  <td>{request.type}</td>
                  <td>{request.borrowerName}</td>
                  <td>{new Date(request.requestDate).toLocaleDateString()}</td>
                  <td>
                    <span className={`priority-badge ${request.priority}`}>
                      {request.priority}
                    </span>
                  </td>
                  <td>
                    <span className={`status-badge ${request.status}`}>
                      {request.status}
                    </span>
                  </td>
                  <td>
                    <button className="action-btn">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Requests;
