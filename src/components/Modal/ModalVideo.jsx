'use client';

import { useEffect } from 'react';
import * as styles from './Modal.module.scss';
import strapiConfig from '@/strapiConfig';

const Modal = ({ videoUrl, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!videoUrl) return null;

  const url = strapiConfig.api;

  return (
    <div
      className={`${styles.modal} ${videoUrl ? styles.active : ''}`}
      onClick={onClose}
    >
      <div
        className={styles.modal__contentVideo}
        onClick={(e) => e.stopPropagation()}
      >
        <button className={styles.modal__closeVideo} onClick={onClose}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M18 6L6 18"
              stroke="#745344"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6 6L18 18"
              stroke="#745344"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <video
          src={`${url}${videoUrl}`}
          className={styles.modal__contentVideoVideo}
          controls
          autoPlay
        ></video>
      </div>
    </div>
  );
};

export default Modal;
