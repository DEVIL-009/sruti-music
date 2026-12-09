import type { ReactNode, MouseEventHandler } from 'react';
import { Link } from 'react-router-dom';
import type { MouseEvent } from 'react';
import { downloadUrl, getOfficialReleaseDownloadUrl } from '../config/release';
import { useRewardedDownload } from './RewardedDownloadProvider';

type ReleaseDownloadLinkProps = {
  className: string;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  downloadHref?: string;
};

export function ReleaseDownloadLink({
  className,
  children,
  onClick,
  downloadHref,
}: ReleaseDownloadLinkProps) {
  const { requestDownload } = useRewardedDownload();
  const safeDownloadUrl = getOfficialReleaseDownloadUrl(downloadHref ?? downloadUrl ?? '');
  function handleDownload(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    event.preventDefault();
    requestDownload(safeDownloadUrl ?? undefined, event.currentTarget);
  }

  if (!safeDownloadUrl) {
    return (
      <Link to="/download" className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <a href={safeDownloadUrl} className={className} onClick={handleDownload}>
      {children}
    </a>
  );
}
