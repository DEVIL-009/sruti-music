import { FeatureVisualCard } from './FeatureVisualCard';
import { appScreens } from '../data/appScreens';

export function BentoShowcase() {
  return (
    <div className="bento" data-reveal data-stagger>
      <FeatureVisualCard
        eyebrow="Create"
        title="Bring it together."
        description="Create playlists and bring supported music into one place."
        className="feature-visual-card--create"
        image={appScreens.create.src}
        imageAlt={appScreens.create.alt}
      />
      <FeatureVisualCard
        eyebrow="Your playlists"
        title="Every playlist has a place."
        description="Revisit playlist details and keep your listening organized."
        className="feature-visual-card--playlist"
        image={appScreens.playlistDetails.src}
        imageAlt={appScreens.playlistDetails.alt}
      />
    </div>
  );
}
