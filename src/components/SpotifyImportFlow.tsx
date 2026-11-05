import { AppScreenVisual } from './AppScreenVisual';
import { appScreens } from '../data/appScreens';

export function SpotifyImportFlow() {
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
    </div>
  );
}
