import { ArrowDownToLine, Check, Copy, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { currentRelease, downloadUrl, hasPublishedRelease } from '../config/release';
import { Brand } from './Brand';
import { ReleaseDownloadLink } from './ReleaseDownloadLink';

function Metadata({ label, value }: { label: string; value: string }) {
  return (
    <div className="release-meta">
      <span>{label}</span>
      <strong>{value || 'Not provided'}</strong>
    </div>
  );
}

export function DownloadPanel() {
  const [copied, setCopied] = useState(false);

  async function copyChecksum() {
    try {
      await navigator.clipboard.writeText(currentRelease.sha256);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      console.error('Unable to copy the release checksum.', error);
    }
  }

  return (
    <section className="download-panel">
      <div className="download-panel-top">
        <div className="download-brand"><Brand /></div>
        <span className={`release-status${hasPublishedRelease ? ' release-status--ready' : ''}`}>
          <span />{hasPublishedRelease ? 'Official release' : 'No release published'}
        </span>
      </div>
      <h2>{hasPublishedRelease && currentRelease.version ? `Sruti ${currentRelease.version}` : 'Sruti for Android'}</h2>
      <p className="download-summary">
        {hasPublishedRelease
          ? 'The official Android application, ready for your device.'
          : 'Get the latest available version of Sruti for Android.'}
      </p>
      <div className="release-grid">
        <Metadata label="Version" value={currentRelease.version} />
        <Metadata label="Released" value={currentRelease.releaseDate} />
        <Metadata label="APK size" value={currentRelease.fileSize} />
        <Metadata label="APK file" value={currentRelease.fileName} />
        <Metadata label="Minimum Android" value={currentRelease.minAndroidVersion} />
        <Metadata label="Target SDK" value={currentRelease.targetSdk ? currentRelease.targetSdk : ''} />
        <Metadata label="Release channel" value={currentRelease.releaseChannel} />
        <Metadata label="Version code" value={currentRelease.versionCode} />
      </div>
      {hasPublishedRelease ? (
        <ReleaseDownloadLink
          className="button button--primary button--large download-action"
          downloadHref={downloadUrl ?? undefined}
        >
          <ArrowDownToLine size={18} />
          Download official APK
        </ReleaseDownloadLink>
      ) : (
        <button className="button button--disabled button--large download-action" type="button" disabled>
          <ArrowDownToLine size={18} />
          Download coming soon
        </button>
      )}
      <p className="download-state">
        {hasPublishedRelease
          ? 'Download only from this official site. Review Android’s installation prompts before proceeding.'
          : 'An official APK has not been published here yet. Please check back later.'}
      </p>
      {hasPublishedRelease && currentRelease.releasePageUrl && (
        <a
          className="release-details-link"
          href={currentRelease.releasePageUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          View official release notes <span aria-hidden="true">↗</span>
        </a>
      )}
      {hasPublishedRelease && currentRelease.sha256 && (
        <div className="checksum">
          <ShieldCheck size={17} />
          <div><span>SHA-256 checksum</span><code>{currentRelease.sha256}</code></div>
          <button type="button" aria-label="Copy SHA-256 checksum" onClick={copyChecksum}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </div>
      )}
    </section>
  );
}
