import React from 'react';
import Header from '../../components/Header/Header';
import '../../styles/Documents.css';

interface Document {
  id: string;
  fileName: string;
  type: string;
  uploadedBy: string;
  uploadDate: string;
  size: string;
  status: 'verified' | 'pending' | 'rejected';
}

const Documents: React.FC = () => {
  const [documents] = React.useState<Document[]>([
    {
      id: 'DOC001',
      fileName: 'income_proof.pdf',
      type: 'Income Proof',
      uploadedBy: 'John Smith',
      uploadDate: '2024-01-15',
      size: '2.4 MB',
      status: 'verified'
    },
    {
      id: 'DOC002',
      fileName: 'id_verification.pdf',
      type: 'ID Verification',
      uploadedBy: 'Sarah Johnson',
      uploadDate: '2024-01-14',
      size: '1.8 MB',
      status: 'pending'
    },
    {
      id: 'DOC003',
      fileName: 'bank_statement.pdf',
      type: 'Bank Statement',
      uploadedBy: 'Michael Brown',
      uploadDate: '2024-01-13',
      size: '3.2 MB',
      status: 'verified'
    }
  ]);

  return (
    <div className="documents-page">
      <Header />
      <div className="page-content">
        <div className="page-header">
          <h1>Documents</h1>
          <p className="page-subtitle">Manage all uploaded documents</p>
        </div>

        <div className="documents-grid">
          {documents.map(doc => (
            <div key={doc.id} className="document-card">
              <div className="document-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="document-info">
                <h3>{doc.fileName}</h3>
                <p className="document-type">{doc.type}</p>
                <div className="document-meta">
                  <span>{doc.uploadedBy}</span>
                  <span>•</span>
                  <span>{doc.size}</span>
                  <span>•</span>
                  <span>{new Date(doc.uploadDate).toLocaleDateString()}</span>
                </div>
                <span className={`status-badge ${doc.status}`}>
                  {doc.status}
                </span>
              </div>
              <button className="download-btn">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Documents;
