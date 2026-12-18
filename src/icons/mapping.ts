/* ========================
  Icon Mapping: Custom -> Lucide
  Maps old custom icon names to lucide-react equivalents.
  Icons without a match are marked 'custom' and kept as SVGs with currentColor.
  ======================== */

// Icon name mapping: old custom names -> lucide names (or 'custom')
export const iconMap: Record<string, string> = {
  // Social icons -> lucide
  facebook: 'facebook',
  dribbble: 'dribbble',
  github: 'github',
  linkedin: 'linkedin',

  // Action/check icons
  check: 'check',
  checkCircle: 'check',
  calendar: 'calendar',
  stopwatch: 'stopwatch',

  // User/people icons
  user: 'user',
  userGroup: 'users',
  satisfiedClients: 'users',

  // Arrow navigation
  arrowDown: 'arrow-down',
  arrowUp: 'arrow-up',
  navigationLeft: 'chevron-left',
  navigationRight: 'chevron-right',

  // Media/device icons (no lucide exact match - kept custom)
  iphone: 'custom',
  windows: 'custom',
  safari: 'custom',

  // Media player/icons
  task: 'custom',
  clock: 'clock',

  // Star/rating
  star: 'star',
  starOutline: 'star',

  // Close/remove
  close: 'x',
  remove: 'x',

  // Decorative/other (kept custom)
  quote: 'custom',
  voice: 'custom',
  darkVoice: 'custom',

  // Metric/achievement icons (kept custom)
  companyProgress: 'custom',
  companyProgress2: 'custom',
  projectAchievementCheck: 'check',
  projectTeamMembers: 'users',
  projectSatisfiedClients: 'users',

  // Graph/visualization
  graphCheck: 'check',

  // Three dots
  threeDots: 'more-horizontal',

  // Reload/reload
  reload: 'refresh',

  // Original custom icons that have no lucide equivalent
  arrowIcon: 'custom',
  voiceIcon2: 'custom',
  stopwatchIcon: 'custom',
  userGroupIcon: 'custom',
  clockIcon: 'clock',
  messageIcon: 'message',
  taskIcon: 'custom',
  transferSuccessIcon: 'custom',
  downArrowIcon: 'arrow-down',
  upArrowIcon: 'arrow-up',
  starIcon: 'star',
  starIconV2: 'star',
  xIcon: 'x',
  quoteIcon: 'custom',
  navigationArrow: 'chevron-left',
  phoneIcon: 'custom',
  windowsIcon: 'custom',
  safariIcon: 'custom',
  clockIcon2: 'clock',
  messageIcon2: 'message',
  taskIcon2: 'custom',
  transferSuccessIcon2: 'custom',
  downArrowIcon2: 'arrow-down',
  upArrowIcon2: 'arrow-up',
  starIcon2: 'star',
  starIconV22: 'star',
  xIcon2: 'x',
  quoteIcon2: 'custom',
};