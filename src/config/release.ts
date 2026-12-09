export type Release = {
  version: string;
  versionCode: string;
  releaseDate: string;
  fileSize: string;
  minAndroidVersion: string;
  targetSdk: string;
  fileName: string;
  apkUrl: string;
  sha256: string;
  releaseChannel: string;
  isAvailable: boolean;
  releaseNotes: string[];
  releasePageUrl: string;
};

export const releaseRepositoryUrl = 'https://github.com/Darknight4433/Sruti_app';
export const releaseHistoryUrl = `${releaseRepositoryUrl}/releases`;

export function getReleasePageUrl(version: string): string {
  return `${releaseRepositoryUrl}/releases/tag/v${version}`;
}

function getReleaseAssetUrl(version: string, fileName: string): string {
  return `${releaseRepositoryUrl}/releases/download/v${version}/${fileName}`;
}

export const currentRelease: Release = {
  version: '1.2.2',
  versionCode: '5',
  releaseDate: 'October 25, 2026',
  fileSize: '20.08 MiB (21,057,625 bytes)',
  minAndroidVersion: 'Android 8.0 (API 26)',
  targetSdk: '35',
  fileName: 'Sruti-Latest.apk',
  apkUrl: getReleaseAssetUrl('1.2.2', 'Sruti-Latest.apk'),
  sha256: 'c3fb7922b2aaa5429e2bfa8ca16c0101a175697b490ebda73117c91b3f9d01a7',
  releaseChannel: 'Stable',
  isAvailable: true,
  releaseNotes: [
    'Updated the Android 8.0+ adaptive launcher icon with a dark obsidian background and electric-cyan styling.',
    'Fixed a white launcher icon background on some Android launchers.',
    'Refined icon safe-zone alignment and supplied launcher assets for multiple screen densities.',
    'Refreshed the in-app Sruti logo with improved contrast and a cyan glow.',
  ],
  releasePageUrl: getReleasePageUrl('1.2.2'),
};

export const releaseHistory: Release[] = [
  {
    version: '1.2.1',
    versionCode: '',
    releaseDate: 'October 25, 2026',
    fileSize: '19.95 MiB (20,923,818 bytes)',
    minAndroidVersion: '',
    targetSdk: '',
    fileName: 'Sruti-Latest.apk',
    apkUrl: getReleaseAssetUrl('1.2.1', 'Sruti-Latest.apk'),
    sha256: 'cc03550b7c06f1f816331cb46430c50537530bb1575602351626d31b0e9c6bc0',
    releaseChannel: 'Stable',
    isAvailable: true,
    releaseNotes: [],
    releasePageUrl: getReleasePageUrl('1.2.1'),
  },
  {
    version: '1.2.0',
    versionCode: '',
    releaseDate: 'October 24, 2026',
    fileSize: '19.94 MiB (20,907,434 bytes)',
    minAndroidVersion: '',
    targetSdk: '',
    fileName: 'Sruti-Latest.apk',
    apkUrl: getReleaseAssetUrl('1.2.0', 'Sruti-Latest.apk'),
    sha256: 'ef8bfb684e7be5b9f0275089cf6332deaa6b10afb50c06d815e69b3f76d833d4',
    releaseChannel: 'Stable',
    isAvailable: true,
    releaseNotes: [],
    releasePageUrl: getReleasePageUrl('1.2.0'),
  },
  {
    version: '1.1.0',
    versionCode: '',
    releaseDate: 'October 21, 2026',
    fileSize: '28.18 MiB (29,545,669 bytes)',
    minAndroidVersion: '',
    targetSdk: '',
    fileName: 'Sruti-Latest.apk',
    apkUrl: getReleaseAssetUrl('1.1.0', 'Sruti-Latest.apk'),
    sha256: '2461a71d28f0826f36575230da4f07bccedf0cc84327eecd8e3c14173a2706dd',
    releaseChannel: 'Stable',
    isAvailable: true,
    releaseNotes: [],
    releasePageUrl: getReleasePageUrl('1.1.0'),
  },
];

export function getOfficialReleaseDownloadUrl(value: string): string | null {
  const safeUrl = getSafeReleaseUrl(value);
  if (!safeUrl) return null;
  const officialReleases = [currentRelease, ...releaseHistory];
  return officialReleases.some(
    (release) => release.isAvailable && getSafeReleaseUrl(release.apkUrl) === safeUrl,
  ) ? safeUrl : null;
}

export function getSafeReleaseUrl(value: string): string | null {
  const url = value.trim();
  if (!url) return null;
  if (url.startsWith('/') && !url.startsWith('//')) return url;
  try {
    const parsedUrl = new URL(url);
    return parsedUrl.protocol === 'https:' ? parsedUrl.toString() : null;
  } catch {
    return null;
  }
}

export const downloadUrl = getSafeReleaseUrl(currentRelease.apkUrl);
export const hasPublishedRelease = currentRelease.isAvailable && Boolean(downloadUrl);
