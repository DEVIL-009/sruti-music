import type { ReactNode, MouseEventHandler } from 'react';
import { Link } from 'react-router-dom';
import { downloadUrl, hasPublishedRelease } from '../config/release';

type ReleaseDownloadLinkProps = {
  className: string;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function ReleaseDownloadLink({
  className,
  children,
  onClick,
}: ReleaseDownloadLinkProps) {
  if (!hasPublishedRelease || !downloadUrl) {
    return (
      <Link to="/download" className={className} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <a href={downloadUrl} className={className} onClick={onClick}>
      {children}
    </a>
  );
}
