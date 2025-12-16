import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useAppDispatch } from '../../store/hooks';
import { submitLoan } from '../../store/loansSlice';
import { CreateLoanPayload, UploadedFile } from '../../types/Loan';
import Header from '../../components/Header/Header';
import UploadModal from '../../components/UploadModal/UploadModal';
import '../../styles/CreateLoan.css';

interface LoanFormData {
  loanName: string;
  incomePeriod: string;
  additionalComments: string;
}

const CreateLoan: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { register, handleSubmit, formState: { errors } } = useForm<LoanFormData>();
  
  const [files, setFiles] = useState<File[]>([]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const newFiles = Array.from(e.dataTransfer.files);
      setFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const newFiles = Array.from(e.target.files);
      setFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const handleFileRemove = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: LoanFormData) => {
    if (files.length === 0) {
      alert('Please upload at least one document');
      return;
    }

    const uploadedFiles: UploadedFile[] = files.map((file, index) => ({
      id: `file-${index}-${Date.now()}`,
      name: file.name,
      size: file.size,
      type: file.type,
      uploadedAt: new Date().toISOString()
    }));

    const payload: CreateLoanPayload = {
      loanName: data.loanName,
      incomePeriod: Number(data.incomePeriod),
      additionalComments: data.additionalComments,
      files: uploadedFiles
    };

    setShowUploadModal(true);
    
    try {
      await dispatch(submitLoan(payload)).unwrap();
      handleUploadComplete();
    } catch (error) {
      setShowUploadModal(false);
    }
  };

  const handleCancelUpload = () => {
    setShowUploadModal(false);
  };

  const handleUploadComplete = () => {
    setShowUploadModal(false);
    navigate('/');
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <>
      <Header />
      <div className="create-loan">
        <form onSubmit={handleSubmit(onSubmit)} className="loan-form">
          {/* Create New Loan Section */}
          <div className="form-section">
            <div className="section-header-icon">
              <div className="section-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <h2>Create New Loan</h2>
            </div>
            
            <div className="horizontal-form-group">
              <div className="form-field">
                <label htmlFor="loanName">Loan Name <span className="required">*</span></label>
                <input
                  id="loanName"
                  type="text"
                  className={`form-input ${errors.loanName ? 'error' : ''}`}
                  placeholder="Enter loan name"
                  {...register('loanName', { 
                    required: 'Loan name is required',
                    minLength: { value: 3, message: 'Name must be at least 3 characters' }
                  })}
                />
                {errors.loanName && (
                  <span className="error-message">{errors.loanName.message}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="incomePeriod">Income Period <span className="required">*</span></label>
                <input
                  id="incomePeriod"
                  type="text"
                  className={`form-input ${errors.incomePeriod ? 'error' : ''}`}
                  placeholder="Enter period (months)"
                  {...register('incomePeriod', { required: 'Income period is required' })}
                />
                {errors.incomePeriod && (
                  <span className="error-message">{errors.incomePeriod.message}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="additionalComments">Additional Comments</label>
                <input
                  id="additionalComments"
                  type="text"
                  className="form-input"
                  placeholder="Enter comments"
                  {...register('additionalComments')}
                />
              </div>
            </div>
          </div>

          {/* Drag and Drop Section */}
          <div className="form-section">
            <div 
              className={`drag-drop-zone ${dragActive ? 'active' : ''}`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="drag-drop-content">
                <svg className="upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                <h3>Drag & Drop files here</h3>
                <p>or</p>
                <label htmlFor="file-upload" className="file-upload-btn">
                  Browse Files
                  <input
                    id="file-upload"
                    type="file"
                    multiple
                    onChange={handleFileInput}
                    style={{ display: 'none' }}
                  />
                </label>
                <p className="file-info">Supports: PDF, JPG, PNG (Max 10MB per file)</p>
              </div>
            </div>
          </div>

          {/* Selected Files Section */}
          {files.length > 0 && (
            <div className="form-section">
              <h3 className="files-header">Selected Files to Upload ({files.length})</h3>
              <div className="selected-files-list">
                {files.map((file, index) => (
                  <div key={index} className="file-item">
                    <div className="file-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div className="file-info-content">
                      <p className="file-name">{file.name}</p>
                      <p className="file-size">{formatFileSize(file.size)}</p>
                    </div>
                    <button
                      type="button"
                      className="remove-file-btn"
                      onClick={() => handleFileRemove(index)}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => navigate('/')}
            >
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Create Loan
            </button>
          </div>
        </form>

        <UploadModal
          isOpen={showUploadModal}
          onCancel={handleCancelUpload}
          onComplete={handleUploadComplete}
        />
      </div>
    </>
  );
};

export default CreateLoan;
