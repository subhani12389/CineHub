export const CINEMA_ROLES = {
  CREATIVE: [
    'Director',
    'Assistant Director',
    'Screenwriter',
    'Story Writer',
    'Dialogue Writer',
    'DOP / Cinematographer',
    'Editor',
    'Music Director',
    'Composer',
    'Lyricist',
    'Sound Designer',
    'Colorist',
    'Choreographer',
    'Production Designer',
    'Art Director',
    'Costume Designer',
    'Makeup Artist',
    'VFX Artist'
  ],
  CAST: [
    'Actor',
    'Actress',
    'Supporting Actor',
    'Character Artist',
    'Dancer',
    'Voice Artist',
    'Stunt Artist'
  ],
  PRODUCTION: [
    'Producer',
    'Executive Producer',
    'Line Producer',
    'Production Manager',
    'Production Assistant',
    'Casting Director',
    'Camera Operator',
    'Lighting Crew',
    'Sound Crew',
    'Location Manager',
    'Other Crew'
  ]
} as const;

export const ALL_ROLES = [
  ...CINEMA_ROLES.CREATIVE,
  ...CINEMA_ROLES.CAST,
  ...CINEMA_ROLES.PRODUCTION
];

export const GENRES = [
  'Action',
  'Thriller',
  'Drama',
  'Romance',
  'Comedy',
  'Horror',
  'Sci-Fi',
  'Mystery',
  'Crime',
  'Fantasy',
  'Documentary',
  'Biography',
  'Historical',
  'Musical',
  'Animation',
  'Short Film'
] as const;

export const LANGUAGES = [
  'Telugu',
  'Tamil',
  'Hindi',
  'Kannada',
  'Malayalam',
  'English',
  'Bengali',
  'Marathi',
  'Gujarati',
  'Spanish',
  'French'
] as const;

export const EXPERIENCE_LEVELS = [
  'Beginner (0-2 yrs)',
  'Intermediate (2-5 yrs)',
  'Experienced (5+ yrs)',
  'Veteran (10+ yrs)'
] as const;

export const BUDGET_CATEGORIES = [
  'PRE_PRODUCTION',
  'CAST',
  'CREW',
  'EQUIPMENT',
  'LOCATIONS',
  'TRAVEL',
  'FOOD',
  'POST_PRODUCTION',
  'MARKETING',
  'CONTINGENCY',
  'OTHER'
] as const;

export const EQUIPMENT_CATEGORIES = [
  'CAMERA',
  'LIGHTING',
  'SOUND',
  'GRIP',
  'DRONE',
  'OTHER'
] as const;

export const PROJECT_FORMATS = [
  { value: 'FEATURE_FILM', label: 'Feature Film' },
  { value: 'SHORT_FILM', label: 'Short Film' },
  { value: 'WEB_SERIES', label: 'Web Series' },
  { value: 'DOCUMENTARY', label: 'Documentary' },
  { value: 'MUSIC_VIDEO', label: 'Music Video' },
  { value: 'ADVERTISEMENT', label: 'Advertisement' },
  { value: 'OTHER', label: 'Other' }
] as const;
