import { useEffect } from 'react';
import { AppScreenVisual } from './AppScreenVisual';
import { appScreens } from '../data/appScreens';
import { useAmbientActivity } from '../hooks/useAmbientActivity';

export function SpotifyImportFlow() {
  const { ref, isActive } = useAmbientActivity<HTMLDivElement>();

  useEffect(() => {
    if (!isActive) return;
    const root = ref.current;
    const pulse = root?.querySelector<HTMLElement>('.spotify-demo__pulse');
    if (!pulse) return;

    let cancelled = false;
    let animation: { play: () => void; revert: () => void } | undefined;

    void import('animejs').then(({ animate }) => {
      if (cancelled) return;
      animation = animate(pulse, {
        opacity: [0.35, 1],
        duration: 2200,
        ease: 'inOut(2)',
        alternate: true,
        loop: true,
        autoplay: false,
      });
      animation.play();
    }).catch((error: unknown) => {
      if (!cancelled) console.error('Unable to initialize the playlist demo animation.', error);
    });

    return () => {
      cancelled = true;
      animation?.revert();
    };
  }, [isActive, ref]);

  return (
    <div className="spotify-flow spotify-flow--screen" data-reveal="right">
      <AppScreenVisual
        {...appScreens.spotifyImport}
        className="spotify-import-screen"
        caption="Spotify playlist import · Sruti app"
      />
      <p className="spotify-flow__note">
        Playlist metadata is imported; Spotify audio is not transferred. Matches and playback depend on source availability.
      </p>
      <section
        ref={ref}
        className="spotify-demo"
        aria-labelledby="spotify-demo-title"
      >
        <div className="spotify-demo__heading">
          <div>
            <span className="eyebrow">Illustrative example</span>
            <h3 id="spotify-demo-title">Possible source results</h3>
          </div>
          <span className="spotify-demo__pulse" aria-hidden="true" />
        </div>
        <ul className="spotify-demo__tracks">
          <li>
            <span className="spotify-demo__index" aria-hidden="true">01</span>
            <span className="spotify-demo__track-name">Example track</span>
            <span className="spotify-demo__match">Possible match</span>
          </li>
          <li>
            <span className="spotify-demo__index" aria-hidden="true">02</span>
            <span className="spotify-demo__track-name">Example track</span>
            <span className="spotify-demo__unmatched">No match</span>
          </li>
        </ul>
        <p>Example only, not live results. Availability and playback depend on each source.</p>
      </section>
    </div>
  );
}
