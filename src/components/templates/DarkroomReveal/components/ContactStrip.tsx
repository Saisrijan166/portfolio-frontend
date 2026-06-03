import React from 'react';
import styles from '../DarkroomReveal.module.css';
import { PolaroidContentContact } from '../types';

interface ContactStripProps {
  data: PolaroidContentContact;
  name: string | null;
}

export function ContactStrip({ data, name }: ContactStripProps) {
  return (
    <div className={styles.contactStrip}>
      <div className={styles.contactCenter}>
        <span className={styles.contactName}>{name}</span>
      </div>
      <div className={styles.contactLinks}>
        {data.email && (
          <a href={`mailto:${data.email}`} className={styles.thumbnailFrame}>
            <div className={styles.thumbnailIcon}>@</div>
            <span className={styles.thumbnailLabel}>Email</span>
          </a>
        )}
        {data.github && (
          <a href={data.github} target="_blank" rel="noopener noreferrer" className={styles.thumbnailFrame}>
            <div className={styles.thumbnailIcon}>Git</div>
            <span className={styles.thumbnailLabel}>GitHub</span>
          </a>
        )}
        {data.linkedin && (
          <a href={data.linkedin} target="_blank" rel="noopener noreferrer" className={styles.thumbnailFrame}>
            <div className={styles.thumbnailIcon}>In</div>
            <span className={styles.thumbnailLabel}>LinkedIn</span>
          </a>
        )}
        {data.resumeAvailable && (
          <a href="/api/resume" target="_blank" rel="noopener noreferrer" className={styles.thumbnailFrame}>
            <div className={styles.thumbnailIcon}>↓</div>
            <span className={styles.thumbnailLabel}>Resume</span>
          </a>
        )}
      </div>
    </div>
  );
}
