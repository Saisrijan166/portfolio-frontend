export const NEON_THEME_KEY = 'neon-terminal-theme';

export const NEON_COPY = {
  sectionCmds: {
    about:          '$ cat ./about.md',
    experience:     '$ ls -la ./experience/',
    education:      '$ cat ./education.log',
    skills:         '$ npm list --depth=0 skills',
    certifications: '$ verify --certs',
    projects:       '$ git log --oneline',
    contact:        '$ ping --reach-me',
  },
  sectionLabels: {
    about:          'about',
    experience:     'experience',
    education:      'education',
    skills:         'skills',
    certifications: 'certifications',
    projects:       'projects',
    contact:        'contact',
  },
  placeholders: {
    about:          'No data. Add your bio in admin.',
    experience:     'No entries found.',
    education:      'No records found.',
    skills:         'No packages installed.',
    certifications: 'No certificates found.',
    projects:       'No commits yet.',
    contact:        'No contact info.',
  },
  prompt:  '❯',
  version: 'v2.0.0',
  status:  'ONLINE',
} as const;

export const NT = {
  // Root
  root:       'min-h-screen lg:h-screen flex flex-col lg:flex-row font-mono antialiased relative overflow-x-hidden lg:overflow-hidden',

  // Sidebar / nav panel
  sidebar:    'w-full lg:w-[280px] xl:w-[320px] lg:h-screen lg:sticky lg:top-0 lg:overflow-y-auto flex-shrink-0 flex flex-col border-b lg:border-b-0 lg:border-r z-20',
  sidebarInner: 'flex flex-col h-full p-6 lg:p-8',

  // Sidebar top bar
  topBar:     'flex items-center gap-2 mb-8',
  trafficDot: 'w-3 h-3 rounded-full',

  // Identity
  nameBlock:  'mb-6',
  userName:   'text-2xl xl:text-3xl font-bold tracking-tight leading-none',
  userRole:   'text-sm mt-2 leading-snug',
  userStatus: 'inline-flex items-center gap-1.5 text-xs mt-3 px-2 py-0.5 rounded-sm border',

  // Nav
  nav:        'mt-8 flex-1',
  navItem:    'flex items-center gap-3 py-2.5 text-xs tracking-widest uppercase transition-all duration-150 cursor-pointer group',
  navIndex:   'text-[10px] w-5 flex-shrink-0',
  navLabel:   'flex-1',
  navArrow:   'opacity-0 group-hover:opacity-100 transition-opacity',

  // Sidebar footer
  footer:     'mt-auto pt-6 border-t',
  footerLine: 'text-[10px] tracking-widest uppercase',

  // Main content
  main:       'flex-1 min-w-0 lg:h-screen lg:overflow-y-auto',

  // Section
  section:    'border-b px-6 md:px-10 lg:px-14 py-12 lg:py-16 relative',
  lastSection:'px-6 md:px-10 lg:px-14 py-12 lg:py-16 relative',

  // Section header (terminal prompt)
  sectionHdr: 'flex items-center gap-3 mb-10',
  sectionCmd: 'text-sm font-bold tracking-wide',
  sectionLn:  'flex-1 border-t border-dashed border-current opacity-20',
  sectionNum: 'text-xs opacity-40 font-normal',

  // About
  aboutText:  'text-base lg:text-xl leading-relaxed lg:leading-loose',
  aboutLine:  'flex items-start gap-3',
  aboutPrompt:'flex-shrink-0 mt-1.5',

  // Experience
  expList:    'space-y-12',
  expItem:    'grid grid-cols-1 md:grid-cols-[180px_1fr] gap-4 md:gap-8',
  expMeta:    'text-xs uppercase tracking-widest leading-loose',
  expDuration:'font-bold',
  expBody:    '',
  expRole:    'text-xl lg:text-2xl font-bold mb-1',
  expCompany: 'text-base italic mb-4',
  expDesc:    'space-y-2 text-sm lg:text-base leading-relaxed opacity-80',

  // Education
  eduList:    'space-y-10',
  eduItem:    'flex flex-col sm:flex-row gap-4 sm:gap-10',
  eduDate:    'text-xs font-bold uppercase tracking-widest flex-shrink-0 w-32',
  eduBody:    '',
  eduDegree:  'text-lg lg:text-xl font-bold mb-1',
  eduSchool:  'text-sm italic',
  eduGrade:   'text-xs mt-2 px-2 py-0.5 inline-block border rounded-sm',

  // Skills
  skillGroups:'space-y-8',
  skillGroup: '',
  skillCat:   'text-xs font-bold uppercase tracking-widest mb-3',
  skillTags:  'flex flex-wrap gap-2',
  skillTag:   'px-3 py-1.5 text-xs border rounded-sm font-mono tracking-wide transition-colors duration-150',

  // Certifications
  certGrid:   'grid grid-cols-1 sm:grid-cols-2 gap-6',
  certCard:   'p-5 border rounded-sm relative overflow-hidden',
  certTitle:  'text-base font-bold mb-1 pr-6',
  certIssuer: 'text-xs uppercase tracking-widest',
  certDate:   'text-xs mt-3',
  certBadge:  'absolute top-4 right-4 text-lg',

  // Projects
  projList:   'space-y-14',
  projItem:   'group',
  projHdr:    'flex items-end justify-between mb-4 pb-2 border-b border-dashed',
  projTitle:  'text-2xl lg:text-3xl font-bold group-hover:underline transition-all',
  projYear:   'text-xs font-bold tracking-widest flex-shrink-0 ml-4',
  projOverview:'text-sm lg:text-base leading-relaxed mb-4 opacity-80',
  projTags:   'flex flex-wrap gap-2',
  projTag:    'text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 border rounded-sm',
  projLinks:  'flex gap-4 mt-4',
  projLink:   'text-xs uppercase tracking-widest underline',

  // Contact
  contactGrid:'grid grid-cols-1 sm:grid-cols-2 gap-10',
  contactHead:'text-xs font-bold uppercase tracking-widest mb-4',
  contactLine:'text-sm py-1.5 border-b flex items-center justify-between',
  contactLabel:'',
  contactVal: 'underline',
  resumeBtn:  'mt-6 inline-flex items-center gap-2 px-5 py-2.5 border text-xs font-bold uppercase tracking-widest transition-all duration-150',
} as const;
