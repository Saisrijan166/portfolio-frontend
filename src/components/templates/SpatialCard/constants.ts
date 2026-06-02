export const SPATIAL_THEME_KEY = 'spatial-card-theme';
export const SPATIAL_STYLE_ID = 'spatial-card-styles';

export const SPATIAL_COPY = {
  scrollHint: 'Swipe or scroll horizontally',
  noDataPrefix: 'No',
  noDataSuffix: 'data yet — update in admin.',
  coreCompetencies: 'Core Competencies',
  certifications: 'Certifications',
  email: 'Email',
  links: 'Links',
  viewResume: 'View Full Resume',
} as const;

export const SPATIAL_SECTIONS = [
  { title: 'About', emoji: '👤' },
  { title: 'Experience', emoji: '💼' },
  { title: 'Education', emoji: '🎓' },
  { title: 'Skills & Certs', emoji: '⚡' },
  { title: 'Projects', emoji: '🚀' },
  { title: 'Contact', emoji: '✉️' },
] as const;

export const SPATIAL_CLASSES = {
  root: 'min-h-screen font-sans overflow-hidden relative flex flex-col',
  ambientRoot: 'absolute inset-0 pointer-events-none z-0 overflow-hidden',
  ambientA: 'absolute -top-1/4 -right-1/4 w-[70vw] h-[70vw] rounded-full filter blur-[120px] opacity-60',
  ambientB: 'absolute -bottom-1/3 -left-1/4 w-[60vw] h-[60vw] rounded-full filter blur-[100px] opacity-50',
  ambientGrid: 'absolute inset-0',
  header: 'relative z-10 pt-14 md:pt-20 px-8 md:px-16 flex-shrink-0',
  headerInner: 'max-w-3xl',
  avatar: 'w-14 h-14 rounded-2xl object-cover mb-6 shadow-md',
  title: 'text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-none mb-3',
  role: 'text-xl md:text-2xl font-light mb-6',
  hint: 'flex items-center gap-2 text-xs font-medium',
  rail: 'relative z-10 flex-1 flex items-center overflow-x-auto overflow-y-hidden snap-x snap-mandatory py-8 pl-[4vw] pr-[4vw] scroll-smooth custom-scroll-x',
  railInner: 'flex items-stretch h-[72vh]',
  card: 'flex-shrink-0 w-[88vw] md:w-[72vw] lg:w-[68vw] snap-center h-[72vh] flex flex-col rounded-3xl mr-4 md:mr-8 border overflow-hidden transition-all duration-500 shadow-lg',
  cardHeader: 'flex-shrink-0 px-8 pt-8 pb-5 border-b',
  cardHeaderInner: 'flex items-center gap-3',
  cardNumber: 'text-xs font-bold tracking-[0.18em] uppercase px-2.5 py-1 rounded-full border',
  cardEmoji: 'text-lg',
  cardTitle: 'text-sm font-semibold tracking-widest uppercase',
  cardBody: 'flex-1 overflow-y-auto px-8 py-6 custom-scroll',
  cardPlaceholder: 'h-full flex items-center justify-center rounded-2xl border-2 border-dashed opacity-30',
  aboutBody: 'flex flex-col gap-7',
  aboutText: 'text-lg md:text-xl leading-relaxed font-light',
  aboutEmail: 'inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl w-fit border hover:scale-[1.02] transition-transform duration-200',
  timelineItem: 'relative pl-5',
  timelineLine: 'absolute left-[5px] top-5 bottom-0 w-px border-l border-dashed',
  timelineDot: 'absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full ring-4',
  eyebrow: 'text-xs font-semibold tracking-widest uppercase block',
  expTitle: 'text-xl font-bold mb-0.5',
  expCompany: 'text-base font-medium mb-4',
  expList: 'space-y-2',
  eduCard: 'p-5 rounded-2xl border transition-colors duration-200',
  tag: 'px-2.5 py-1 rounded-lg',
  skillTag: 'px-3 py-1.5 text-sm font-medium rounded-xl border transition-colors duration-200',
  certCard: 'flex items-start gap-4 p-4 rounded-2xl border transition-colors duration-200',
  certIcon: 'flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-base',
  projectCard: 'group p-5 rounded-2xl border hover:border-violet-500/40 transition-all duration-300',
  projectTag: 'text-xs px-2.5 py-1 rounded-lg font-medium border',
  linkButton: 'inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border hover:border-violet-500/40 transition-all duration-200 hover:scale-[1.02]',
  resumeButton: 'inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl w-full text-sm font-bold tracking-wide transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-sm',
  nav: 'relative z-10 flex-shrink-0 pb-6 flex items-center justify-center gap-2 backdrop-blur-sm',
  navButton: 'rounded-full transition-all duration-300',
} as const;

export const SPATIAL_ICONS = {
  medal: '🏅',
  location: '📍',
  arrow: '→',
} as const;
