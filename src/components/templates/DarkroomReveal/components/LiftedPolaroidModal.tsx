'use client';

import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import styles from '../DarkroomReveal.module.css';
import { PolaroidItem } from '../types';
import { TYPE_LABELS, CARD_TAGLINE, CARD_BG } from '../constants';
import { PolaroidPhotoContent } from './PolaroidPhotoContent';

interface Props {
  item: PolaroidItem | null;
  items: PolaroidItem[];
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export function LiftedPolaroidModal({ item, items, onClose, onNext, onPrev }: Props) {
  const idx     = items.findIndex(i => i.id === item?.id);
  const hasPrev = idx > 0;
  const hasNext = idx < items.length - 1;

  useEffect(() => {
    if (!item) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape')                   onClose();
      if (e.key === 'ArrowRight' && hasNext)    onNext();
      if (e.key === 'ArrowLeft'  && hasPrev)    onPrev();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [item, hasNext, hasPrev, onClose, onNext, onPrev]);

  if (!item || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className={styles.modalOverlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Detail: ${item.title}`}
    >
      <div
        className={styles.modalInner}
        onClick={e => e.stopPropagation()}
      >
        {/* ── Polaroid ── */}
        <div className={styles.modalPolaroidWrap}>
          <div className={styles.modalPolaroid}>
            {/* Photo zone */}
            <div className={styles.modalPhotoZone}>
              <PolaroidPhotoContent item={item} modal />
              {/* Accent bar */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                height: 4, background: item.accentColor, zIndex: 4, opacity: 0.85,
              }} />
            </div>

            {/* Caption */}
            <div className={styles.modalCaption}>
              <div className={styles.modalCaptionTitle}>
                {TYPE_LABELS[item.type] ?? item.type.toUpperCase()}
              </div>
              <div className={styles.modalCaptionSub}>
                <div>{item.photoDate}</div>
                <div>{CARD_TAGLINE[item.type]}</div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Sidebar nav ── */}
        <div className={styles.modalSide}>
          <button
            className={styles.modalBtn}
            onClick={onPrev}
            disabled={!hasPrev}
            aria-label="Previous"
          >←</button>

          <button
            className={styles.modalClose}
            onClick={onClose}
            aria-label="Close"
          >×</button>

          <button
            className={styles.modalBtn}
            onClick={onNext}
            disabled={!hasNext}
            aria-label="Next"
          >→</button>

          <div className={styles.modalProgress}>
            {idx + 1} / {items.length}
          </div>
          <div className={styles.modalKbd}>← esc →</div>
        </div>
      </div>
    </div>,
    document.body
  );
}
