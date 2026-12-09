import { AppScreenVisual } from './AppScreenVisual';
import { AmbientBackground } from './AmbientBackground';
import { appScreens } from '../data/appScreens';

export function HeroComposition() {
  return (
    <div
      className="hero-composition"
      data-motion-active
    >
      <AmbientBackground className="hc-atmosphere" />
      <div className="hc-atmosphere__orbs" aria-hidden="true">
        <span className="hc-orb hc-orb--1" />
        <span className="hc-orb hc-orb--2" />
        <span className="hc-orb hc-orb--3" />
      </div>

      <AppScreenVisual
        {...appScreens.nowPlaying}
        className="hc-core app-screen-visual--hero"
        caption="Now Playing · Sruti for Android"
        loading="eager"
        fetchPriority="high"
      />
    </div>
  );
}
