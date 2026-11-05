import { AppScreenVisual } from './AppScreenVisual';
import { appScreens } from '../data/appScreens';

export function AppShowcase() {
  return (
    <AppScreenVisual
      {...appScreens.library}
      className="app-screen-visual--about"
      caption="Your Sruti library"
      loading="lazy"
    />
  );
}
