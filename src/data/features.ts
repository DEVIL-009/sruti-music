import {
  AudioLines,
  Compass,
  Headphones,
  Heart,
  Library,
  ListMusic,
  Smartphone,
  type LucideIcon,
} from 'lucide-react';

export type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
  detail: string;
};

export const features: Feature[] = [
  {
    title: 'Music playback',
    description: 'Play music from your device and tracks supported by available sources.',
    icon: AudioLines,
    detail:
      'Sruti plays music from your personal library and supported downloaded files. Source permissions, file support and playback behavior vary by release.',
  },
  {
    title: 'Your music library',
    description: 'Keep device music, playlists and liked songs together.',
    icon: Library,
    detail:
      'Browse music on your device and organize your listening with playlists and liked songs. Available library features may vary by version.',
  },
  {
    title: 'Playlists',
    description: 'Bring tracks together into playlists for different moments.',
    icon: ListMusic,
    detail:
      'Create and organize playlists to shape the way you listen. Available playlist options may vary by version.',
  },
  {
    title: 'Liked songs',
    description: 'Keep the tracks you love together in one place.',
    icon: Heart,
    detail:
      'Sruti supports keeping liked songs together. Open the app to see how this collection is presented in your version.',
  },
  {
    title: 'Music discovery',
    description: 'Search and match tracks through supported music sources.',
    icon: Compass,
    detail:
      'Release notes describe matching imported Spotify playlist tracks against supported catalogs, including JioSaavn and Jamendo. Results depend on source availability; Sruti is not an unlimited streaming catalog.',
  },
  {
    title: 'Listening experience',
    description: 'A personal player with artwork-adaptive color details.',
    icon: Headphones,
    detail:
      'Release notes describe dynamic album-art colors across player controls and app surfaces. Exact playback controls depend on the installed app version.',
  },
  {
    title: 'Adaptive app icon',
    description: 'A refined launcher icon and refreshed in-app logo.',
    icon: Smartphone,
    detail:
      'Version 1.2.2 refreshed the adaptive launcher icon for Android 8.0+ with a dark obsidian background, electric-cyan styling and tuned safe-zone alignment. It also refreshed the Sruti logo used in settings and dialogs.',
  },
];
