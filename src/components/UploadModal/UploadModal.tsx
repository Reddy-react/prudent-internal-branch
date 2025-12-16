import React, { useEffect, useState } from 'react';
import '../../styles/UploadModal.css';

interface UploadModalProps {
  isOpen: boolean;
  onCancel: () => void;
  onComplete: () => void;
  duration?: number;
}

const UploadModal: React.FC<UploadModalProps> = ({ 
  isOpen, 
  onCancel, 
  onComplete,
  duration = 9 
}) => {
  const [countdown, setCountdown] = useState(duration);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setCountdown(duration);
      setProgress(0);
      return;
    }

    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimeout(onComplete, 100);
          return 0;
        }
        return prev - 1;
      });
      
      setProgress((prev) => {
        const increment = 100 / duration;
        return Math.min(prev + increment, 100);
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen, duration, onComplete]);

  if (!isOpen) return null;

  return (
    <div className="upload-modal-overlay">
      <div className="upload-modal">        
        <div className="upload-modal-body">
          <div className="upload-spinner"></div>
          <h2>Uploading Files</h2>
          <p className="upload-message">
            Please wait while we process and analyze your documents...
          </p>
          <p className="upload-countdown">
            This may take up to {countdown} second{countdown !== 1 ? 's' : ''}
          </p>
          
          <div className="upload-progress-bar">
            <div 
              className="upload-progress-fill" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
        
        <div className="upload-modal-footer">
          <button 
            className="cancel-upload-btn"
            onClick={onCancel}
          >
            Cancel Upload
          </button>
          <div className="timer-btn">
            Wait for {countdown} second{countdown !== 1 ? 's' : ''}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;
