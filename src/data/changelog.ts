export type ChangelogEntry = {
  version: string;
  date: string;
  type: string;
  features: string[];
  improvements: string[];
  fixes: string[];
  knownIssues: string[];
};

export const changelog: ChangelogEntry[] = [
  {
    version: '1.2.2',
    date: 'October 25, 2026',
    type: 'Stable release',
    features: [],
    improvements: [
      'Updated the Android 8.0+ adaptive launcher icon with a dark obsidian background and electric-cyan styling.',
      'Refined icon safe-zone alignment and supplied launcher assets for multiple screen densities.',
      'Refreshed the Sruti logo used in app settings and dialogs.',
    ],
    fixes: [
      'Fixed a white launcher icon background on some Android launchers.',
    ],
    knownIssues: [],
  },
  {
    version: '1.2.1',
    date: 'October 25, 2026',
    type: 'Stable release',
    features: [
      'Added automatic 10-minute checks for imported Spotify playlists.',
      'Added on-demand playlist sync from the playlist screen.',
    ],
    improvements: [
      'Matches newly detected playlist tracks against JioSaavn and Jamendo catalogs.',
      'Retries matching tracks that could not be resolved previously.',
    ],
    fixes: [],
    knownIssues: [],
  },
  {
    version: '1.2.0',
    date: 'October 24, 2026',
    type: 'Stable release',
    features: [
      'Added sharing for downloaded MP3 files and export to the device Music/Sruti folder.',
      'Added clearer playlist actions and track-add feedback.',
    ],
    improvements: [
      'Refined Spotify-style spacing, song rows, multi-selection actions and bottom clearance.',
      'Improved album-art color theming and title matching for Unicode and non-Latin scripts.',
    ],
    fixes: [
      'Avoids adding songs that are already present in the selected playlist.',
    ],
    knownIssues: [],
  },
  {
    version: '1.1.0',
    date: 'October 21, 2026',
    type: 'Stable release',
    features: [
      'Moved playlists to the top of the Home screen.',
      'Added a dedicated downloaded-music folder with offline Play All and Shuffle.',
    ],
    improvements: [
      'Applied dynamic album-art colors across player controls and app surfaces.',
      'Improved embedded ID3 artwork extraction for local MP3 tracks.',
    ],
    fixes: [],
    knownIssues: [],
  },
];
