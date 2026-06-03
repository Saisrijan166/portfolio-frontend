import React from 'react';
import styles from '../DarkroomReveal.module.css';
import { PolaroidItem } from '../types';
import { getPolaroidTransform } from '../utils/polaroidLayout';
import { useDevelopSequence } from '../hooks/useDevelopSequence';
import { DevelopAnimation } from './DevelopAnimation';
import { DEVELOP_STAGGER_MS } from '../constants';

interface PolaroidCardProps {
  item: PolaroidItem;
  index: number;
  onLift: (item: PolaroidItem) => void;
  isLifted: boolean;
  isIntersecting: boolean;
  forceRevealed?: boolean;
}

export function PolaroidCard({ item, index, onLift, isLifted, isIntersecting, forceRevealed }: PolaroidCardProps) {
  const transform = getPolaroidTransform(index);
  const state = useDevelopSequence(isIntersecting || !!forceRevealed, index * DEVELOP_STAGGER_MS);
  const finalState = forceRevealed ? 'revealed' : state;
  
  return (
    <div 
      className={`${styles.polaroidWrapper} ${isLifted ? styles.isLifted : ''}`}
      style={{
        transform: `translate(${transform.translateX}px, ${transform.translateY}px) rotate(${transform.rotate}deg)`
      }}
      onClick={() => onLift(item)}
      data-id={item.id}
    >
      <div className={`${styles.polaroid} ${item.type === 'identity' ? styles.polaroidIdentity : ''}`}>
        <div className={styles.photoArea} style={{ backgroundColor: '#f0ede4' }}>
          <DevelopAnimation state={finalState} />
          <div className={styles.photoContent} style={{ opacity: finalState === 'revealed' ? 1 : 0 }}>
            {item.type === 'identity' && (
              <div className={styles.contentIdentity}>
                <h2 style={{ fontSize: '24px', textAlign: 'center', margin: '40px 0 10px 0' }}>{(item.content as any).name}</h2>
                <p style={{ fontSize: '14px', fontStyle: 'italic', textAlign: 'center' }}>{(item.content as any).roleTitle}</p>
                <hr style={{ margin: '10px 0' }} />
                <small style={{ fontSize: '11px', display: 'block' }}>{(item.content as any).bio}</small>
              </div>
            )}
            {item.type === 'experience' && (
              <div className={styles.contentExperience}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <strong style={{ fontSize: '16px' }}>{(item.content as any).roleTitle}</strong>
                  <span style={{ fontSize: '10px', color: '#777' }}>{(item.content as any).yearRange}</span>
                </div>
                <div style={{ color: item.accentColor, fontSize: '13px', marginBottom: '8px' }}>{(item.content as any).company}</div>
                <hr style={{ margin: '8px 0' }} />
                <ul style={{ padding: 0, margin: 0, listStyle: 'none' }}>
                  {(item.content as any).responsibilities.slice(0, 2).map((r: string, i: number) => (
                    <li key={i} style={{ fontSize: '11px', marginBottom: '4px' }}>— {r}</li>
                  ))}
                </ul>
              </div>
            )}
            {item.type === 'project' && (
              <div className={styles.contentProject}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <strong style={{ fontSize: '16px' }}>{(item.content as any).name} {(item.content as any).liveLink ? '↗' : ''}</strong>
                  <span style={{ fontSize: '10px', color: '#777' }}>{(item.content as any).year}</span>
                </div>
                <p style={{ fontSize: '11px', margin: '8px 0', lineHeight: 1.4 }}>{(item.content as any).overview}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '12px' }}>
                  {(item.content as any).techStack.map((t: string, i: number) => (
                    <span key={i} style={{ fontSize: '9px', padding: '2px 6px', background: 'rgba(0,0,0,0.05)', borderRadius: '4px' }}>{t}</span>
                  ))}
                </div>
              </div>
            )}
            {item.type === 'education' && (
              <div className={styles.contentEducation}>
                <strong style={{ fontSize: '16px' }}>{(item.content as any).degree}</strong>
                <div style={{ color: item.accentColor, fontSize: '12px', margin: '4px 0' }}>{(item.content as any).institute}</div>
                <div style={{ fontSize: '10px', color: '#777' }}>{(item.content as any).duration}</div>
              </div>
            )}
            {item.type === 'skill-group' && (
              <div className={styles.contentSkill}>
                <strong style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '1px' }}>{(item.content as any).category}</strong>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '16px' }}>
                  {(item.content as any).skills.map((s: any, i: number) => (
                    <span key={i} style={{ fontFamily: '"Caveat", cursive', fontSize: `${13 + (i % 5)}px`, transform: `rotate(${(i % 3 - 1) * 4}deg)` }}>{s.name}</span>
                  ))}
                </div>
              </div>
            )}
            {item.type === 'certification' && (
              <div className={styles.contentCert}>
                <strong style={{ fontSize: '14px' }}>{(item.content as any).title}</strong>
                <div style={{ color: item.accentColor, fontSize: '11px', margin: '4px 0' }}>{(item.content as any).issuer}</div>
                <div style={{ fontSize: '10px', color: '#777' }}>{(item.content as any).issuedOn}</div>
              </div>
            )}
            {item.type === 'contact' && (
              <div className={styles.contentContact} style={{ textAlign: 'center', paddingTop: '40px' }}>
                <div style={{ fontFamily: '"Caveat", cursive', fontSize: '24px', marginBottom: '20px' }}>Let's Work Together</div>
              </div>
            )}
          </div>
        </div>
        <div className={styles.captionStrip}>
          <div className={styles.captionTitle}>{item.title}</div>
          <div className={styles.captionDate}>{item.photoDate}</div>
        </div>
      </div>
    </div>
  );
}
