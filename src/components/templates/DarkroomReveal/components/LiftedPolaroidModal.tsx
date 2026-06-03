import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import styles from '../DarkroomReveal.module.css';
import { PolaroidItem } from '../types';

interface LiftedPolaroidModalProps {
  item: PolaroidItem | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export function LiftedPolaroidModal({ item, onClose, onNext, onPrev }: LiftedPolaroidModalProps) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!item || !mounted) return null;

  return createPortal(
    <div className={styles.modalOverlay} onClick={onClose}>
      <button className={styles.navBtn} onClick={(e) => { e.stopPropagation(); onPrev(); }}>&lt;</button>
      
      <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose}>×</button>
        <div className={`${styles.polaroid} ${styles.polaroidModal}`}>
          <div className={styles.photoArea}>
            <div className={styles.photoContent} style={{ opacity: 1 }}>
              <pre style={{ fontSize: '10px', whiteSpace: 'pre-wrap', color: 'black', fontFamily: 'monospace' }}>
                {JSON.stringify(item.content, null, 2)}
              </pre>
            </div>
          </div>
          <div className={styles.captionStrip}>
            <div className={styles.captionTitle}>{item.title}</div>
            <div className={styles.captionDate}>{item.photoDate}</div>
          </div>
        </div>
      </div>

      <button className={styles.navBtn} onClick={(e) => { e.stopPropagation(); onNext(); }}>&gt;</button>
    </div>,
    document.body
  );
}
