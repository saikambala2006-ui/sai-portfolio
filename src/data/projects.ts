export type ProjectCategory = 'Video Editing' | 'Vibe Coding';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  meta: string;
  summary: string;
  role: string;
  tools: string[];
  outcome: string;
  accent: string;
  surface: string;
  artworkVariant:
    | 'drift-reel'
    | 'framecut-app'
    | 'launch-trailer'
    | 'habittape-app'
    | 'fest-aftermovie'
    | 'promptdeck-app';
  timelineCuts?: { label: string; time: string; pct: number }[];
  liveNote?: string;
}

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'midnight-drift',
    title: 'Midnight Velocity Reel',
    category: 'Video Editing',
    year: '2026',
    meta: '01:18 · 60fps',
    summary:
      'High-energy automotive montage built around speed ramps, whip-pan transitions, and punchy exhaust sound design synced frame-by-frame to a phonk beat.',
    role: 'Lead Editor & Sound Design',
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve'],
    outcome: 'Achieved 74% average watch-through across Instagram Reels and YouTube Shorts.',
    accent: '#FF6B2B',
    surface: '#2A1654',
    artworkVariant: 'drift-reel',
    timelineCuts: [
      { label: 'Cold Open Rev', time: '00:00', pct: 0 },
      { label: 'Beat Drop Ramp', time: '00:18', pct: 24 },
      { label: 'Tunnel Whip-Pan', time: '00:41', pct: 52 },
      { label: 'Freeze Frame End', time: '01:06', pct: 84 },
    ],
  },
  {
    id: 'framecut-app',
    title: 'FrameCut Beat Timeline',
    category: 'Vibe Coding',
    year: '2026',
    meta: 'Web App · React',
    summary:
      'A lightweight browser tool that lets short-form editors drop audio markers, preview snap-to-beat cut points, and export EDL timestamps in one click.',
    role: 'Concept, Design & Vibe Coding',
    tools: ['React', 'TypeScript', 'Tailwind CSS', 'Web Audio API'],
    outcome: 'Trimmed rough-cut marker prep time from 20 minutes down to under 3 minutes per reel.',
    accent: '#FBD249',
    surface: '#3B2072',
    artworkVariant: 'framecut-app',
    liveNote: 'Includes keyboard tap-to-mark (Spacebar) and instant CSV marker export.',
  },
  {
    id: 'creator-launch-trailer',
    title: 'Creator Studio Launch Cut',
    category: 'Video Editing',
    year: '2025',
    meta: '02:04 · 4K',
    summary:
      'Fast-paced product announcement trailer combining crisp UI zoom callouts, animated kinetic captions, and warm teal-violet color grading.',
    role: 'Video Editor & Motion Graphics',
    tools: ['After Effects', 'Premiere Pro', 'Audition'],
    outcome: 'Anchored the creator launch page and drove 3.2x more click-throughs than static banners.',
    accent: '#FBD249',
    surface: '#1F133D',
    artworkVariant: 'launch-trailer',
    timelineCuts: [
      { label: 'Title Card Slam', time: '00:00', pct: 0 },
      { label: 'Screen Walkthrough', time: '00:32', pct: 26 },
      { label: 'Fast Feature Montage', time: '01:14', pct: 60 },
      { label: 'CTA End Slate', time: '01:52', pct: 90 },
    ],
  },
  {
    id: 'habittape-app',
    title: 'HabitTape Scrapbook',
    category: 'Vibe Coding',
    year: '2025',
    meta: 'Web App · Local-First',
    summary:
      'Tactile daily habit tracker inspired by masking-tape journals, featuring zero-login instant saving, streak stamps, and calming focus states.',
    role: 'Product Design & Frontend Build',
    tools: ['React', 'Vite', 'Tailwind CSS', 'localStorage'],
    outcome: 'Shipped as a clean single-page web app from initial sketch to working build in one weekend.',
    accent: '#FF6B2B',
    surface: '#F4DF8F',
    artworkVariant: 'habittape-app',
    liveNote: 'Designed around oversized touch targets and instant sticker-stamp feedback.',
  },
  {
    id: 'campus-fest-aftermovie',
    title: 'Campus Fest Aftermovie',
    category: 'Video Editing',
    year: '2025',
    meta: '02:45 · Multi-Cam',
    summary:
      'Multi-camera event recap weaving crowd reactions, stage lighting flashes, riser SFX, and hand-drawn animated title stamps into one cohesive story.',
    role: 'Editor & Colorist',
    tools: ['DaVinci Resolve', 'Premiere Pro', 'Photoshop'],
    outcome: 'Screened live at the closing night showcase and became the most-shared clip of the semester.',
    accent: '#7C5CFF',
    surface: '#28154F',
    artworkVariant: 'fest-aftermovie',
    timelineCuts: [
      { label: 'Golden Hour Gates', time: '00:00', pct: 0 },
      { label: 'Main Stage Strobe', time: '00:54', pct: 33 },
      { label: 'Crowd Singalong', time: '01:48', pct: 65 },
      { label: 'Credits Polaroid Roll', time: '02:26', pct: 89 },
    ],
  },
  {
    id: 'promptdeck-app',
    title: 'PromptDeck Storyboarder',
    category: 'Vibe Coding',
    year: '2026',
    meta: 'Web Tool · Interactive',
    summary:
      'Visual shot-list deck for planning reels and YouTube intros as draggable paper index cards with duration counters and camera angle notes.',
    role: 'Design & Vibe Coding',
    tools: ['React', 'TypeScript', 'Tailwind CSS'],
    outcome: 'Helps creators map a tight 60-second hook-to-payoff outline before opening the editing suite.',
    accent: '#FF6B2B',
    surface: '#4B2C91',
    artworkVariant: 'promptdeck-app',
    liveNote: 'Auto-calculates total runtime as you reorder or duplicate shot cards.',
  },
];

export const TOOLKIT_GROUPS = [
  {
    heading: 'Video Editing & Motion',
    items: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Sound Design & SFX', 'Kinetic Captions', 'Color Grading'],
  },
  {
    heading: 'Vibe Coding & Web',
    items: ['React & TypeScript', 'Tailwind CSS', 'Vite Workflows', 'Rapid Prototyping', 'SVG & Micro-Motion', 'Interactive Tools'],
  },
];

export const WORKFLOW_STEPS = [
  {
    number: '01',
    title: 'Find the Hook',
    description:
      'Whether it is the first 2 seconds of a reel or the hero fold of a website, everything starts with one clear moment worth stopping for.',
  },
  {
    number: '02',
    title: 'Cut for Rhythm',
    description:
      'I pair tight pacing, tactile typography, and purposeful sound or motion so every frame feels intentional and alive.',
  },
  {
    number: '03',
    title: 'Polish & Ship',
    description:
      'Fast iteration loops, clean exports, and responsive web builds ready to share straight with your audience.',
  },
];

export const HIGHLIGHTS = [
  { value: '2', label: 'Creative Crafts' },
  { value: '48+', label: 'Edits & Web Builds' },
  { value: '60fps', label: 'Motion Standard' },
  { value: '100%', label: 'Playful Detail' },
];
