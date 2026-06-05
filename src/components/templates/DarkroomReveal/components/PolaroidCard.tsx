'use client';

import React, { useEffect, useState } from 'react';
import styles from '../DarkroomReveal.module.css';
import { PolaroidItem } from '../types';
import { getPolaroidTransform } from '../utils/polaroidLayout';
import { useDevelopSequence } from '../hooks/useDevelopSequence';
import { PolaroidPhotoContent } from './PolaroidPhotoContent';
import { BinderClip } from './BinderClip';
import { DEVELOP_STAGGER_MS, TYPE_LABELS, CARD_TAGLINE } from '../constants';

const SWING_DELAYS = [
  styles.swingDelay1,
  styles.swingDelay2,
  styles.swingDelay3,
  styles.swingDelay4,
];

interface Props {
  item: PolaroidItem;
  index: number;
  onLift: (item: PolaroidItem) => void;
  isLifted: boolean;
  scrollX: number;
  padLeft: number;
  cardW: number;
  cardMX: number;
}

export function PolaroidCard({
  item, index, onLift, isLifted,
  scrollX, padLeft, cardW, cardMX,
}: Props) {
  const [vis, setVis]     = useState(false);
  const transform         = getPolaroidTransform(index);
  const state             = useDevelopSequence(vis, index * DEVELOP_STAGGER_MS);
  const swingDelay        = SWING_DELAYS[index % SWING_DELAYS.length];
  const baseTransform     = `rotate(${transform.rotate}deg)`;

  // Trigger development when card scrolls into viewport
  useEffect(() => {
    if (vis) return;
    const vw   = typeof window !== 'undefined' ? window.innerWidth : 1440;
    const slotW = cardW + cardMX * 2;
    const left  = padLeft + index * slotW - scrollX;
    if (left < vw + 400 && left > -500) setVis(true);
  }, [scrollX, index, padLeft, vis, cardW, cardMX]);

  return (
    <div
      className={styles.polaroidSlot}
      style={{ width: cardW, margin: `0 ${cardMX}px` }}
    >
      {/* Hang string */}
      <div className={styles.hangString} />

      {/* Binder clip */}
      <BinderClip className={styles.clipSvg} />

      {/* Card — swing + base rotation */}
      <div
        className={`${styles.polaroidWrapper} ${styles.swinging} ${swingDelay}`}
        style={{
          width: cardW,
          transform: baseTransform,
          ['--base-transform' as any]: baseTransform,
          opacity: isLifted ? 0.22 : 1,
          filter: isLifted ? 'brightness(0.25) saturate(0.2)' : undefined,
        }}
        onClick={() => onLift(item)}
        role="button"
        tabIndex={0}
        aria-label={`Open ${item.title}`}
        onKeyDown={e => e.key === 'Enter' && onLift(item)}
      >
        <div className={styles.polaroid}>
          {/* Photo */}
          <div className={styles.photoZone}>
            <PolaroidPhotoContent item={item} />

            {/* Developer wash */}
            {state !== 'revealed' && (
              <div className={`${styles.developWash} ${state === 'developing' ? styles.developing : ''}`}>
                {state === 'blank' && <div className={styles.blankPhoto} />}
              </div>
            )}

            {/* Accent bar */}
            <div className={styles.instaxBar} style={{ background: item.accentColor }} />
          </div>

          {/* Caption */}
          <div className={styles.caption}>
            <div className={styles.captionMain}>
              {TYPE_LABELS[item.type] ?? item.type.toUpperCase()}
            </div>
            <div className={styles.captionMeta}>
              <div className={styles.captionDate}>{item.photoDate}</div>
              <div className={styles.captionTagline}>{CARD_TAGLINE[item.type] ?? 'INSTAX 2024'}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
