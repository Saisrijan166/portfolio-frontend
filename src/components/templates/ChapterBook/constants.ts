export const CHAPTERBOOK_THEME_KEY = 'chapterbook-theme';

export const TOTAL_SPREADS = 7; // 0 to 6

export const STYLES = {
  root: 'h-screen overflow-hidden flex items-center justify-center p-6 sm:p-10 transition-colors duration-500 font-serif',
  bookContainer: 'w-full max-w-[900px] h-[90vh] max-h-[620px] relative flex shadow-2xl transition-transform duration-500 perspective-[1200px] isolate',
  previewBookContainer: 'w-full max-w-[900px] flex flex-col gap-8 transform scale-[0.8] origin-top',
  previewSpread: 'flex w-full h-[620px] relative shadow-2xl mb-8',
  spine: 'w-[28px] bg-[#8b5e3c] h-full flex flex-col items-center justify-between py-6 z-20 shrink-0 hidden sm:flex',
  spineText: 'transform -rotate-90 text-[12px] text-white tracking-[0.15em] whitespace-nowrap mt-12',
  spineTicks: 'flex flex-col gap-2 flex-grow justify-center',
  spineTick: 'w-1 h-1 rounded-full transition-colors duration-300',
  pageLeft: 'w-1/2 h-full relative overflow-hidden transition-colors duration-500 rounded-l-md border-r border-black/10 origin-right',
  pageRight: 'w-1/2 h-full relative overflow-hidden transition-colors duration-500 rounded-r-md border-l border-white/10 origin-left',
  gutter: 'absolute top-0 bottom-0 left-1/2 w-[2px] bg-black/20 z-10 blur-[1px] transform -translate-x-1/2',
  pageInner: 'absolute inset-0 p-4 lg:p-[40px_36px_52px_36px] flex flex-col',
  pageNumber: 'absolute bottom-6 left-0 right-0 text-center text-[11px] font-serif transition-colors duration-300',
  runningHeader: 'absolute top-6 left-0 right-0 text-center text-[9px] uppercase font-serif tracking-widest transition-colors duration-300',
  
  // Theme variants
  light: {
    rootBg: 'bg-[#2c2420]',
    pageLeftBg: 'bg-[#f7f3eb]',
    pageRightBg: 'bg-[#f5f0e8]',
    text: 'text-[#2c1810]',
    muted: 'text-[#8b7355]',
    spineTickActive: 'bg-white',
    spineTickInactive: 'bg-white/30',
  },
  dark: {
    rootBg: 'bg-black',
    pageLeftBg: 'bg-[#1a1612]',
    pageRightBg: 'bg-[#1c1814]',
    text: 'text-[#e8dcc8]',
    muted: 'text-[#8a7a60]',
    spineTickActive: 'bg-white',
    spineTickInactive: 'bg-white/30',
  }
};

export const SPREAD_NAMES = [
  'Title',
  'Curriculum Vitae',
  'Experience',
  'Education',
  'Technical Proficiencies',
  'Projects',
  'Contact'
];
