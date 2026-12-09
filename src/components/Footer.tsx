import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Brand } from './Brand';
import { site } from '../config/site';
import { ads } from '../config/ads';

export function Footer() {
  const ownerName = site.ownerName.trim();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer" data-reveal>
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="brand-link" aria-label="Sruti home">
              <Brand />
            </Link>
            <p>A considered space for the music that’s yours.</p>
          </div>
          <div className="footer-column">
            <h2>Explore</h2>
            <Link to="/features">Features</Link>
            <Link to="/download">Download</Link>
            <Link to="/changelog">What’s new</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/about">About Sruti</Link>
          </div>
          <div className="footer-column">
            <h2>Help &amp; legal</h2>
            <Link to="/faq">FAQ</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/terms">Terms of use</Link>
            {ads.consentRequired && (ads.enabled || ads.rewardedAds.enabled) && (
              <button
                type="button"
                className="footer-choice"
                onClick={() => window.dispatchEvent(new Event('sruti-open-consent'))}
              >
                Privacy choices
              </button>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {currentYear} {ownerName ? `${ownerName}. All rights reserved.` : 'Sruti'}</span>
          <a href="#top" className="back-top">
            Back to top <ArrowUpRight size={14} />
          </a>
        </div>
        <p className="footer-note">Made by KAVEXA</p>
        {ads.enabled && (
          <p className="footer-note">This website may display advertising. The Sruti app does not contain ads.</p>
        )}
      </div>
    </footer>
  );
}
