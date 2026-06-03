import React, { useMemo, useRef, useEffect } from 'react';
import styles from './DarkroomReveal.module.css';
import { PortfolioData } from '../shared/types';
import { mapPortfolioDataToPolaroids } from './utils/dataMapper';
import { DarkroomScene } from './components/DarkroomScene';
import { FilmStripSidebar } from './components/FilmStripSidebar';
import { LightLeakOverlay } from './components/LightLeakOverlay';
import { ContactStrip } from './components/ContactStrip';
import { LiftedPolaroidModal } from './components/LiftedPolaroidModal';
import { useInfiniteScroll } from './hooks/useInfiniteScroll';
import { useLiftedPolaroid } from './hooks/useLiftedPolaroid';

export default function DarkroomReveal({ data }: { data: PortfolioData }) {
  const items = useMemo(() => mapPortfolioDataToPolaroids(data), [data]);
  const { liftedItem, setLiftedItem, clearLifted } = useLiftedPolaroid(items);
  
  const [lightMode, setLightMode] = React.useState<'red' | 'blue'>('red');
  
  useEffect(() => {
    const saved = localStorage.getItem('darkroom-light') as 'red' | 'blue' | null;
    if (saved) setLightMode(saved);
  }, []);

  const toggleTheme = () => {
    const next = lightMode === 'red' ? 'blue' : 'red';
    setLightMode(next);
    localStorage.setItem('darkroom-light', next);
  };

  const containerRef = useRef<HTMLDivElement>(null);
  const [containerHeight, setContainerHeight] = React.useState(0);
  
  useEffect(() => {
    if (containerRef.current) {
      setContainerHeight(containerRef.current.scrollHeight);
    }
  }, [items]);

  useInfiniteScroll(containerHeight, 3);

  const contactItem = items.find(i => i.type === 'contact');
  
  return (
    <div className={styles.root} data-light={lightMode}>
      <LightLeakOverlay />
      <FilmStripSidebar />
      
      <div className={styles.hud}>
        <div className={styles.hudLeft}>
          <div className={styles.hudName}>{data.identity.name}</div>
          <div className={styles.hudRole}>{data.identity.roleTitle}</div>
        </div>
        <div className={styles.hudRight}>
          <button onClick={toggleTheme} className={styles.safelightToggle}>
            <div className={`${styles.lightIndicator} ${lightMode === 'red' ? styles.activeRed : ''}`} style={{ backgroundColor: 'red' }} />
            <div className={`${styles.lightIndicator} ${lightMode === 'blue' ? styles.activeBlue : ''}`} style={{ backgroundColor: 'blue' }} />
          </button>
        </div>
      </div>

      <div ref={containerRef} className={styles.scrollContainer}>
        {/* Top Duplicate */}
        <DarkroomScene items={items} onLift={setLiftedItem} liftedItemId={liftedItem?.id || null} isDuplicated={true} />
        {contactItem && <ContactStrip data={contactItem.content as any} name={data.identity.name} />}
        
        {/* Main Set */}
        <DarkroomScene items={items} onLift={setLiftedItem} liftedItemId={liftedItem?.id || null} isDuplicated={false} />
        {contactItem && <ContactStrip data={contactItem.content as any} name={data.identity.name} />}
        
        {/* Bottom Duplicate */}
        <DarkroomScene items={items} onLift={setLiftedItem} liftedItemId={liftedItem?.id || null} isDuplicated={true} />
        {contactItem && <ContactStrip data={contactItem.content as any} name={data.identity.name} />}
      </div>

      <LiftedPolaroidModal 
        item={liftedItem} 
        onClose={clearLifted}
        onNext={() => {
          const idx = items.findIndex(i => i.id === liftedItem?.id);
          if (idx < items.length - 1) setLiftedItem(items[idx + 1]);
        }}
        onPrev={() => {
          const idx = items.findIndex(i => i.id === liftedItem?.id);
          if (idx > 0) setLiftedItem(items[idx - 1]);
        }}
      />
    </div>
  );
}
