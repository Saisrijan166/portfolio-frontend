import React, { useEffect } from 'react';
import type { ChapterBookProps } from './types';
import { STYLES, TOTAL_SPREADS } from './constants';
import { useChapterBook } from './hooks/useChapterBook';
import { useTemplateTheme } from '../shared/useTemplateTheme';
import { ThemeToggle } from '../shared/ThemeToggle';
import Spine from './components/Spine';
import Spread from './components/Spread';

export default function ChapterBook({ data, isPreview = false }: ChapterBookProps) {
  const { theme, toggleTheme } = useTemplateTheme('chapterbook-theme');
  const themeStyles = theme === 'dark' ? STYLES.dark : STYLES.light;

  const {
    currentSpread,
    isTurning,
    turnDirection,
    handleNext,
    handlePrev
  } = useChapterBook(isPreview);

  useEffect(() => {
    // Inject keyframes for page turning if not present
    if (!document.getElementById('chapterbook-keyframes')) {
      const style = document.createElement('style');
      style.id = 'chapterbook-keyframes';
      style.innerHTML = `
        @keyframes turnForward {
          0% { transform: rotateY(0deg); }
          100% { transform: rotateY(-180deg); }
        }
        @keyframes turnBackward {
          0% { transform: rotateY(0deg); }
          100% { transform: rotateY(180deg); }
        }
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap');
      `;
      document.head.appendChild(style);
    }
  }, []);

  if (isPreview) {
    return (
      <div className={`${STYLES.root} ${themeStyles.rootBg} ${themeStyles.text} flex-col !p-4 !items-center`}>
        <div className="fixed top-4 right-4 z-50">
          <ThemeToggle theme={theme} onToggle={toggleTheme} variant="editorial" />
        </div>
        <div className={STYLES.previewBookContainer}>
          {Array.from({ length: TOTAL_SPREADS }).map((_, idx) => (
            <div key={idx} className={STYLES.previewSpread}>
              <Spine data={data} currentSpread={idx} themeStyles={themeStyles} />
              <Spread
                data={data}
                currentSpread={idx}
                themeStyles={themeStyles}
                isTurning={false}
                turnDirection={null}
                onNext={() => {}}
                onPrev={() => {}}
                isPreview={true}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`${STYLES.root} ${themeStyles.rootBg} ${themeStyles.text}`}>
      <div className="fixed top-6 right-6 z-50">
        <ThemeToggle theme={theme} onToggle={toggleTheme} variant="editorial" />
      </div>
      
      <div className={STYLES.bookContainer}>
        <Spine data={data} currentSpread={currentSpread} themeStyles={themeStyles} />
        <Spread
          data={data}
          currentSpread={currentSpread}
          themeStyles={themeStyles}
          isTurning={isTurning}
          turnDirection={turnDirection}
          onNext={handleNext}
          onPrev={handlePrev}
          isPreview={false}
        />
      </div>
    </div>
  );
}
