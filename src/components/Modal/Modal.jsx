"use client";

import { useEffect } from 'react';
import * as styles from './Modal.module.scss';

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


    const src = "https://youtu.be/" + videoUrl;
    const getEmbedUrl = (src) => {
        const match = src.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/))([\w-]{11})/);
        return match ? `https://www.youtube.com/embed/${match[1]}` : null;
    };

  const embedUrl = getEmbedUrl(src);


  return (
    <div  className={`${styles.modal} ${videoUrl ? styles.active : ''}`} onClick={onClose}>
      <div className={styles.modal__content} onClick={(e) => e.stopPropagation()}>
        <button className={styles.modal__close} onClick={onClose}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18" stroke="#745344" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6 6L18 18" stroke="#745344" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>

        </button>
        <div className={styles.modal__videoWrapper}>
          <iframe
            src={embedUrl}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className={styles.modal__video}
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Modal;
