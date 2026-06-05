'use client';

import React, { useRef, useMemo, useCallback, useEffect, useState } from 'react';
import styles from './DarkroomReveal.module.css';
import { PortfolioData } from '../shared/types';
import { mapPortfolioDataToPolaroids } from './utils/dataMapper';
import { useLiftedPolaroid } from './hooks/useLiftedPolaroid';
import { useHorizontalScroll } from './hooks/useHorizontalScroll';
import { useCustomCursor } from './hooks/useCustomCursor';
import { PolaroidCard } from './components/PolaroidCard';
import { LiftedPolaroidModal } from './components/LiftedPolaroidModal';

const CARD_W  = 300;
const CARD_MX = 88; // margin each slot

export default function DarkroomReveal({ data }: { data: PortfolioData }) {
  const items = useMemo(() => mapPortfolioDataToPolaroids(data), [data]);
  const { liftedItem, setLiftedItem, clearLifted } = useLiftedPolaroid(items);
  const { cursorRef, dotRef } = useCustomCursor();

  const trackRef = useRef<HTMLDivElement>(null);
  const { x: scrollX, progress } = useHorizontalScroll(trackRef);

  const [vw, setVw] = useState(1440);
  useEffect(() => {
    const update = () => setVw(window.innerWidth);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Layout constants
  const isMobile  = vw < 768;
  const isSmall   = vw < 480;
  const cardW     = isSmall ? 180 : isMobile ? 200 : CARD_W;
  const cardMX    = isSmall ? 14  : isMobile ? 18  : 44;
  const PAD       = Math.round(vw * (isMobile ? 0.06 : 0.08));
  const totalW    = PAD * 2 + items.length * (cardW + cardMX * 2);

  // Modal nav
  const idx    = items.findIndex(i => i.id === liftedItem?.id);
  const onNext = useCallback(() => { if (idx < items.length - 1) setLiftedItem(items[idx + 1]); }, [idx, items, setLiftedItem]);
  const onPrev = useCallback(() => { if (idx > 0) setLiftedItem(items[idx - 1]); }, [idx, items, setLiftedItem]);

  // Rope twist marks
  const twistCount = Math.floor(totalW / 22);

  return (
    <div className={styles.root}>
      {/* Custom cursor (desktop only) */}
      <div ref={cursorRef} className={styles.cursor} />
      <div ref={dotRef}    className={styles.cursorDot} />

      {/* ── Darkroom environment ─────────────────────────────────────── */}
      <div className={styles.environment} aria-hidden="true">
        <div className={styles.wall} />
        <div className={styles.safelightGlow} />
        <div className={styles.bench} />
        <div className={styles.developTray} />
        <div className={styles.bottles}>
          {[
            { w: 22, h: 70 }, { w: 16, h: 52 }, { w: 13, h: 44 },
            { w: 19, h: 63 }, { w: 15, h: 38 }, { w: 12, h: 56 },
          ].map((b, i) => (
            <div key={i} className={styles.bottle} style={{ width: b.w, height: b.h }} />
          ))}
        </div>
      </div>

      {/* ── HUD ──────────────────────────────────────────────────────── */}
      <div className={styles.hud}>
        <div className={styles.hudLeft}>
          <span className={styles.hudName}>{data.identity?.name}</span>
          <div className={styles.hudSep} />
          <span className={styles.hudRole}>{data.identity?.roleTitle}</span>
        </div>
        <div className={styles.hudRight}>
          <span className={styles.hudCounter}>{items.length} frames</span>
          <div className={styles.hudScrollHint}>
            <span>DRAG TO SCROLL</span>
            <span className={styles.scrollArrow}>
              <span className={`${styles.scrollArrowSpan} ${styles.scrollArrowSpan1}`}>›</span>
              <span className={`${styles.scrollArrowSpan} ${styles.scrollArrowSpan2}`}>›</span>
              <span className={`${styles.scrollArrowSpan} ${styles.scrollArrowSpan3}`}>›</span>
            </span>
          </div>
        </div>
      </div>

      {/* ── Rope — FIXED position so overflow:hidden on scrollStage can't clip it ── */}
      <div className={styles.ropeTrack} aria-hidden="true">
        <svg
          className={styles.ropeSvg}
          style={{ width: Math.max(totalW, vw + 200) }}
          viewBox={`0 0 ${Math.max(totalW, vw + 200)} 28`}
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="rg" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%"   stopColor="#1a0e06" />
              <stop offset="15%"  stopColor="#5a3818" />
              <stop offset="40%"  stopColor="#7a5228" />
              <stop offset="60%"  stopColor="#8a6030" />
              <stop offset="85%"  stopColor="#5a3818" />
              <stop offset="100%" stopColor="#1a0e06" />
            </linearGradient>
          </defs>
          {/* Drop shadow */}
          <line x1="0" y1="18" x2={totalW} y2="18"
            stroke="rgba(0,0,0,0.6)" strokeWidth="8" strokeLinecap="round" />
          {/* Main rope */}
          <line x1="0" y1="13" x2={totalW} y2="13"
            stroke="url(#rg)" strokeWidth="5.5" strokeLinecap="round" />
          {/* Top highlight */}
          <line x1="0" y1="11" x2={totalW} y2="11"
            stroke="rgba(255,215,140,0.22)" strokeWidth="1.5" strokeLinecap="round" />
          {/* Bottom shadow line */}
          <line x1="0" y1="16" x2={totalW} y2="16"
            stroke="rgba(0,0,0,0.25)" strokeWidth="1" strokeLinecap="round" />
          {/* Twist marks — rope fibre texture */}
          {Array.from({ length: twistCount }).map((_, i) => (
            <line key={i}
              x1={i * 22 + 3} y1="10"
              x2={i * 22 + 13} y2="17"
              stroke="rgba(0,0,0,0.28)" strokeWidth="1"
            />
          ))}
        </svg>
      </div>

      {/* ── Horizontal scroll stage ───────────────────────────────────── */}
      <div className={styles.scrollStage}>
        <div
          ref={trackRef}
          className={styles.scrollTrack}
          style={{
            width: totalW,
            paddingLeft: PAD,
            paddingRight: PAD,
          }}
        >
          {items.map((item, i) => (
            <PolaroidCard
              key={item.id}
              item={item}
              index={i}
              onLift={setLiftedItem}
              isLifted={liftedItem?.id === item.id}
              scrollX={scrollX}
              padLeft={PAD}
              cardW={cardW}
              cardMX={cardMX}
            />
          ))}
        </div>
      </div>

      {/* ── Progress bar ─────────────────────────────────────────────── */}
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${progress * 100}%` }} />
      </div>

      {/* ── Modal ────────────────────────────────────────────────────── */}
      <LiftedPolaroidModal
        item={liftedItem}
        items={items}
        onClose={clearLifted}
        onNext={onNext}
        onPrev={onPrev}
      />
    </div>
  );
}
