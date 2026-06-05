export const CASSETTE_THEME_KEY = 'cassette-portfolio-theme';

export const CASSETTE_COPY = {
  sectionLabels: {
    about:          'SIDE A — BIOGRAPHY',
    experience:     'SIDE A — EXPERIENCE',
    education:      'SIDE A — EDUCATION',
    skills:         'SIDE B — SKILLS',
    certifications: 'SIDE B — CERTIFICATIONS',
    projects:       'SIDE B — PROJECTS',
    contact:        'SIDE B — CONTACT',
  },
  sideMarkers: {
    about:          'A',
    experience:     'A',
    education:      'A',
    skills:         'B',
    certifications: 'B',
    projects:       'B',
    contact:        'B',
  },
  placeholders: {
    about:          'Track not recorded yet.',
    experience:     'No work history on this tape.',
    education:      'No academic tracks found.',
    skills:         'No skills recorded.',
    certifications: 'No certifications on this side.',
    projects:       'No projects on Side B.',
    contact:        'No contact info on tape.',
  },
  playhead: '▶',
  tapeBrand: 'MAXELL UR 90',
  tapeType: 'NORMAL POSITION / TYPE I',
} as const;

// All Tailwind utility strings — no CSS modules
export const CC = {
  // Root
  root:           'min-h-screen lg:h-screen flex flex-col lg:flex-row font-sans antialiased overflow-x-hidden lg:overflow-hidden',

  // ── CASSETTE SHELL (sidebar) ──
  shell:          'w-full lg:w-[360px] xl:w-[400px] lg:h-full flex-shrink-0 flex flex-col items-center justify-between p-6 lg:p-8 border-b lg:border-b-0 lg:border-r z-20 relative overflow-hidden',

  // Shell decorative top bar
  shellTopBar:    'w-full flex items-center justify-between mb-6',
  shellBrand:     'text-[10px] tracking-[0.25em] uppercase font-bold',
  shellType:      'text-[9px] tracking-widest uppercase',

  // Cassette window (reel area)
  cassetteWindow: 'w-full rounded-lg border-2 p-4 mb-6 relative',
  reelContainer:  'flex items-center justify-around',
  reel:           'relative flex items-center justify-center',
  reelOuter:      'w-20 h-20 lg:w-24 lg:h-24 rounded-full border-4 flex items-center justify-center',
  reelInner:      'w-10 h-10 lg:w-12 lg:h-12 rounded-full border-2 flex items-center justify-center',
  reelHub:        'w-4 h-4 rounded-full',
  reelSpoke:      'absolute w-0.5 h-8 rounded-full origin-bottom',
  tapeBridge:     'flex flex-col items-center gap-1 flex-1',
  tapeGuide:      'w-full h-0.5 rounded-full',
  tapeCounter:    'text-[10px] font-mono tracking-widest',

  // Label area (on the cassette)
  cassetteLabel:  'w-full rounded border p-4 mb-6',
  labelBrand:     'text-[9px] tracking-[0.3em] uppercase mb-1',
  labelName:      'text-xl lg:text-2xl font-bold tracking-tight leading-none mb-1',
  labelRole:      'text-sm italic leading-snug mb-3',
  labelLine:      'w-full h-px mb-3',
  labelSideRow:   'flex items-center justify-between',
  labelSideA:     'text-xs font-bold tracking-widest',
  labelSideB:     'text-xs font-bold tracking-widest',
  labelRuntime:   'text-[10px] tracking-wide',

  // Nav tracks
  navTrack:       'w-full space-y-0.5',
  navTrackLabel:  'text-[9px] uppercase tracking-[0.3em] mb-2',
  navItem:        'flex items-center gap-3 py-2 px-3 rounded cursor-pointer transition-all text-xs tracking-wider font-medium group',
  navDot:         'w-1.5 h-1.5 rounded-full flex-shrink-0',
  navSide:        'text-[9px] font-bold w-4 flex-shrink-0',
  navLabel:       'flex-1 uppercase tracking-wider',
  navArrow:       'opacity-0 group-hover:opacity-100 transition-opacity text-xs',

  // Shell bottom
  shellBottom:    'w-full flex items-center justify-between',
  shellBottomText:'text-[9px] tracking-widest uppercase',

  // ── MAIN CONTENT (tape) ──
  main:           'flex-1 min-w-0 lg:overflow-y-auto scroll-smooth',

  // Section
  section:        'relative border-b px-6 md:px-10 lg:px-12 xl:px-16 py-12 lg:py-16',
  lastSection:    'relative px-6 md:px-10 lg:px-12 xl:px-16 py-12 lg:py-16',

  // Section header — tape label style
  sectionHdr:     'flex items-center gap-4 mb-10',
  sectionSide:    'text-[10px] font-bold tracking-[0.3em] uppercase px-2 py-1 rounded',
  sectionTitle:   'text-xs font-bold tracking-[0.25em] uppercase flex-1',
  sectionRule:    'flex-1 h-px',
  sectionNum:     'text-[10px] font-mono',

  // Track lines (decorative) in section bg
  trackLines:     'absolute left-0 top-0 bottom-0 w-1 flex flex-col',

  // About
  aboutQuote:     'text-lg lg:text-xl font-serif italic leading-relaxed md:leading-relaxed lg:leading-loose',
  aboutAttrib:    'mt-6 flex items-center gap-3 text-sm font-bold tracking-widest uppercase',
  aboutLine:      'flex-1 h-px',

  // Experience
  expList:        'space-y-10',
  expItem:        'flex flex-col sm:flex-row gap-0 sm:gap-0 relative',
  expTimeline:    'flex-shrink-0 w-full sm:w-36 flex sm:flex-col items-center sm:items-start gap-2 sm:gap-0 mb-3 sm:mb-0 sm:pr-6',
  expDot:         'w-3 h-3 rounded-full border-2 flex-shrink-0',
  expDuration:    'text-[10px] font-bold uppercase tracking-widest',
  expLine:        'flex-1 sm:w-px sm:flex-1 sm:min-h-8 sm:mt-2 sm:ml-1 h-px sm:h-auto',
  expBody:        'flex-1 sm:pl-0',
  expRole:        'text-xl lg:text-2xl font-bold mb-0.5 leading-tight',
  expCompany:     'text-base font-medium italic mb-3',
  expCurrent:     'inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full border mb-3',
  expDesc:        'space-y-2 text-sm lg:text-base leading-relaxed',
  expDescLine:    'flex gap-2',
  expBullet:      'flex-shrink-0 mt-1.5 w-1 h-1 rounded-full',

  // Education
  eduList:        'space-y-8',
  eduItem:        'flex gap-4 sm:gap-8 items-start',
  eduBadge:       'flex-shrink-0 w-14 h-14 rounded-lg border-2 flex items-center justify-center text-xl font-bold font-serif',
  eduBody:        'flex-1',
  eduDegree:      'text-lg lg:text-xl font-bold mb-0.5 leading-tight',
  eduSchool:      'text-sm italic font-medium mb-1',
  eduMeta:        'text-xs tracking-wide',

  // Skills
  skillGroups:    'space-y-8',
  skillGroupHdr:  'flex items-center gap-3 mb-3',
  skillGroupNum:  'text-[10px] font-bold font-mono w-6',
  skillGroupName: 'text-xs font-bold uppercase tracking-[0.2em]',
  skillGroupRule: 'flex-1 h-px',
  skillTags:      'flex flex-wrap gap-2',
  skillTag:       'px-3 py-1.5 text-xs font-medium rounded border tracking-wide transition-all',
  skillLevel:     'ml-1 text-[9px] opacity-60',

  // Certifications
  certList:       'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6',
  certCard:       'p-5 rounded-lg border-2 relative overflow-hidden',
  certCorner:     'absolute top-0 right-0 w-10 h-10 flex items-center justify-center',
  certCornerText: 'text-xs font-bold tracking-widest rotate-45',
  certTitle:      'text-base lg:text-lg font-bold mb-1 pr-6 leading-tight',
  certIssuer:     'text-xs uppercase tracking-widest font-bold mb-1',
  certDate:       'text-xs',
  certVerify:     'text-[10px] uppercase tracking-widest underline mt-2 inline-block font-bold',

  // Projects
  projList:       'space-y-12',
  projItem:       'group',
  projHdr:        'flex items-end justify-between mb-3 pb-3 border-b-2 border-dashed',
  projIndex:      'text-4xl lg:text-5xl font-bold font-serif opacity-15 group-hover:opacity-30 transition-opacity leading-none',
  projTitleWrap:  'flex-1 pl-4',
  projTitle:      'text-xl lg:text-2xl font-bold leading-tight group-hover:underline transition-all',
  projYear:       'text-xs font-bold tracking-widest flex-shrink-0 ml-4 pb-1',
  projOverview:   'text-sm lg:text-base leading-relaxed mb-4',
  projTags:       'flex flex-wrap gap-2',
  projTag:        'text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border',
  projLinks:      'flex gap-4 mt-4',
  projLink:       'text-xs font-bold uppercase tracking-widest underline transition-colors',

  // Contact
  contactGrid:    'grid grid-cols-1 sm:grid-cols-2 gap-10',
  contactGroup:   '',
  contactHead:    'text-xs font-bold uppercase tracking-widest mb-4 flex items-center gap-2',
  contactHeadLine:'flex-1 h-px',
  contactLinks:   'space-y-3',
  contactLinkRow: 'flex items-center justify-between py-2 border-b',
  contactLabel:   'text-xs uppercase tracking-widest',
  contactVal:     'text-sm font-medium underline decoration-dotted',
  resumeBtn:      'mt-6 flex items-center gap-3 px-6 py-3 border-2 rounded font-bold text-sm uppercase tracking-widest transition-all duration-200 w-fit',
  resumeIcon:     'text-base',

  // Placeholder
  placeholder:    'border-2 border-dashed rounded-lg p-6',
  placeholderText:'text-sm italic',

  // VHS tracking flicker
  trackingBar:    'fixed top-0 left-0 right-0 h-px z-50 pointer-events-none',
} as const;
