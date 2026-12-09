import type { ReactNode } from 'react';
import { AdSlot } from './AdSlot';

type ContentLayoutProps = {
  children: ReactNode;
  sidebar?: boolean;
};

export function ContentLayout({ children, sidebar = true }: ContentLayoutProps) {
  return (
    <div className="container content-layout">
      <div className="content-layout__main">
        {children}
        <AdSlot placement="inContent" />
      </div>
      {sidebar && (
        <div className="content-layout__sidebar">
          <AdSlot placement="sidebar" />
        </div>
      )}
    </div>
  );
}
