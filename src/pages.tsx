import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleHelp,
  Download,
  Headphones,
  Mail,
  Music2,
  Shield,
  Smartphone,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AppShowcase } from './components/AppShowcase';
import { AppScreenVisual } from './components/AppScreenVisual';
import { HeroComposition } from './components/HeroComposition';
import { BentoShowcase } from './components/BentoShowcase';
import { SpotifyImportFlow } from './components/SpotifyImportFlow';
import { AudioWaveform } from './components/AudioWaveform';
import { FAQAccordion } from './components/FAQAccordion';
import { DownloadPanel } from './components/DownloadPanel';
import { PageIntro } from './components/PageIntro';
import { PageMeta } from './components/PageMeta';
import { SectionHeading } from './components/SectionHeading';
import { AdSlot } from './components/AdSlot';
import { ReleaseDownloadLink } from './components/ReleaseDownloadLink';
import { site } from './config/site';
import {
  currentRelease,
  downloadUrl,
  getOfficialReleaseDownloadUrl,
  getReleasePageUrl,
  getSafeReleaseUrl,
  hasPublishedRelease,
  releaseHistory,
  releaseHistoryUrl,
} from './config/release';
import { changelog } from './data/changelog';
import { faqGroups } from './data/faq';
import { features } from './data/features';
import { appScreens } from './data/appScreens';

function CtaBand() {
  return (
    <section className="cta-band container" data-reveal>
      <div>
        <span className="eyebrow">Free Android music player</span>
        <h2>Your music. Your rules.</h2>
        <p>No in-app ads. No subscription required. Bring your playlists and personal music together with Sruti.</p>
      </div>
      <ReleaseDownloadLink className="button button--primary button--large">
        Download Sruti — Free <Download size={17} />
      </ReleaseDownloadLink>
    </section>
  );
}

export function Home() {
  return (
    <>
      <PageMeta title="Your music. Your rules." description={site.defaultDescription} path="/" />
      <main>
        <section className="hero container">
          <div className="hero-atmosphere" aria-hidden="true" data-reveal data-motion-active>
            <span className="hero-light hero-light--one" />
            <span className="hero-light hero-light--two" />
          </div>
          <div className="hero-copy" data-reveal>
            <span className="eyebrow"><span className="eyebrow-dot" /> Free Android music player</span>
            <h1 aria-label="Your music. Your rules.">
              <span className="hero-line-mask"><span className="hero-line">Your music.</span></span>
              <span className="hero-line-mask"><span className="hero-line hero-line--accent">Your rules.</span></span>
            </h1>
            <p className="hero-promise">No in-app ads. No subscriptions.</p>
            <p>
              Discover music, bring your playlists and enjoy your personal music library. Meet Sruti, a free Android music player designed around your listening experience.
            </p>
            <div className="hero-actions">
              <ReleaseDownloadLink className="button button--primary button--large">
                <Download size={17} /> Download Sruti — Free <ArrowUpRight size={15} />
              </ReleaseDownloadLink>
              <a href="#experience" className="button button--secondary button--large">
                Explore the experience <ArrowDownRight size={16} />
              </a>
            </div>
            <div className="hero-trustline">
              <span><Smartphone size={15} /> Android 8.0+</span>
              <span>Free Android music player</span>
              <span>No subscription required</span>
              {hasPublishedRelease && <span>Latest stable v{currentRelease.version}</span>}
            </div>
          </div>
          <HeroComposition />
          <AudioWaveform />
          <span className="hero-index">01 / YOUR MUSIC. YOUR RULES.</span>
        </section>

        <section className="ad-free-section container" data-reveal id="experience">
          <div className="ad-free-heading">
            <span className="eyebrow">A listening experience that stays yours</span>
            <h2>Your music deserves<br /><span>no interruptions.</span></h2>
            <p>Enjoy Sruti without in-app advertising or a required subscription.</p>
          </div>
          <div className="ad-free-benefits" data-stagger>
            <article data-reveal><span>01</span><strong>No in-app ad interruptions</strong></article>
            <article data-reveal><span>02</span><strong>No mandatory premium subscription</strong></article>
            <article data-reveal><span>03</span><strong>Free app download and use</strong></article>
          </div>
          <p className="app-ads-note">This statement is about the Sruti Android app, not website advertising.</p>
        </section>

        <section className="spotify-section container section-pad" data-reveal>
          <div className="spotify-copy" data-reveal="left">
            <span className="eyebrow">Bring your playlists</span>
            <h2>Your playlists.<br /><span>A new way to listen.</span></h2>
            <p>Bring supported Spotify playlist information into Sruti. Import track details, check for possible matches in supported music sources and build your listening experience.</p>
            <p className="source-note">Sruti does not transfer Spotify audio, and not every track can be matched. Sruti is not affiliated with or endorsed by Spotify.</p>
            <Link to="/download" className="text-link">Get Sruti for Android <ArrowRight size={16} /></Link>
          </div>
          <SpotifyImportFlow />
          <ol className="spotify-steps" data-reveal data-stagger>
            <li data-reveal><span>01</span><div><strong>Import</strong><p>Paste a supported Spotify playlist link.</p></div></li>
            <li data-reveal><span>02</span><div><strong>Match</strong><p>Sruti checks available sources and shows tracks that match or could not be resolved.</p></div></li>
            <li data-reveal><span>03</span><div><strong>Listen</strong><p>Play successfully matched tracks through their supported sources.</p></div></li>
          </ol>
        </section>
        <div className="container marketing-cta" data-reveal>
          <ReleaseDownloadLink className="button button--primary button--large">
            Download Sruti — Free <Download size={17} />
          </ReleaseDownloadLink>
        </div>

        <section className="discovery-section section-pad" data-reveal>
          <div className="container">
            <div className="gallery-heading">
              <span className="eyebrow">Search and discover</span>
              <h2>Discover music that moves you.</h2>
              <p>Search your listening experience and explore possible matches through supported music sources. Release notes mention playlist matching against JioSaavn and Jamendo catalogs; source availability and terms apply, and no catalog is unlimited.</p>
            </div>
            <AppScreenVisual
              {...appScreens.search}
              className="marketing-screenshot--wide app-screen-visual--discovery"
              caption="Search · Sruti app"
            />
          </div>
        </section>

        <section className="library-section container section-pad">
          <div className="library-copy" data-reveal="left">
            <span className="eyebrow">Your personal collection</span>
            <h2>Your music.<br /><span>All in one place.</span></h2>
            <p>Keep music from your device close, bring tracks together in personal playlists and revisit the songs you have liked.</p>
            <ul className="library-points">
              <li><Check size={16} /> Device music and personal library</li>
              <li><Check size={16} /> Playlists and liked songs</li>
              <li><Check size={16} /> Downloaded tracks in their own collection</li>
            </ul>
          </div>
          <AppScreenVisual
            {...appScreens.library}
            className="app-screen-visual--library"
            caption="Your music library · Sruti app"
          />
        </section>

        <section className="offline-section container" data-reveal>
          <div className="offline-mark" aria-hidden="true"><Music2 size={25} /></div>
          <div className="offline-copy">
            <span className="eyebrow">For the moments offline</span>
            <h2>Your music, even offline.</h2>
            <p>Listen offline to compatible music stored on your device and tracks already downloaded in Sruti. Whether an online track can be downloaded depends on its source and permissions; not every track is available for offline use.</p>
            <Link to="/features" className="text-link">Explore Sruti features <ArrowRight size={16} /></Link>
          </div>
          <AppScreenVisual
            {...appScreens.downloads}
            className="app-screen-visual--downloads"
            caption="Downloaded music · Sruti app"
          />
        </section>

        <section className="listening-section container section-pad" data-reveal>
          <div className="listening-copy">
            <span className="eyebrow">The listening experience</span>
            <h2>Made for the way you listen.</h2>
            <p>Release notes describe artwork-adaptive color details across player controls and app surfaces, bringing your music’s visual character into the Sruti interface.</p>
            <Link to="/changelog" className="text-link">See verified release notes <ArrowRight size={16} /></Link>
          </div>
          <div className="listening-proof" data-stagger>
            <article data-reveal><span className="eyebrow">01 / Artwork</span><strong>Colors inspired by album art</strong></article>
            <article data-reveal><span className="eyebrow">02 / Playback</span><strong>Your library, playlists and downloaded tracks</strong></article>
          </div>
        </section>

        <section className="bento-section section-pad" data-reveal>
          <div className="container">
            <div className="gallery-heading">
              <span className="eyebrow">Inside Sruti</span>
              <h2>Made for your music.</h2>
              <p>A closer look at creating playlists and keeping your collection organized.</p>
            </div>
            <BentoShowcase />
          </div>
        </section>
        <div className="container marketing-cta" data-reveal>
          <ReleaseDownloadLink className="button button--primary button--large">
            Download Sruti — Free <Download size={17} />
          </ReleaseDownloadLink>
        </div>

        <section className="trust-section container section-pad" data-reveal>
          <div className="trust-heading">
            <span className="eyebrow">Verified release details</span>
            <h2>Download with confidence.</h2>
            <p>Release information comes from the official Sruti GitHub releases.</p>
          </div>
          {hasPublishedRelease ? (
            <div className="trust-grid" data-stagger>
              <article data-reveal><span>Latest stable</span><strong>v{currentRelease.version}</strong></article>
              <article data-reveal><span>Android compatibility</span><strong>{currentRelease.minAndroidVersion}</strong></article>
              <article data-reveal><span>APK size</span><strong>{currentRelease.fileSize}</strong></article>
              <article data-reveal><span>SHA-256</span><code>{currentRelease.sha256}</code></article>
            </div>
          ) : (
            <p className="config-note">A verified APK release is not currently available.</p>
          )}
          <div className="trust-links">
            <Link to="/download#installation" className="text-link">Installation instructions <ArrowRight size={16} /></Link>
            <a href={releaseHistoryUrl} target="_blank" rel="noopener noreferrer" className="text-link">Official GitHub release history <ArrowUpRight size={15} /></a>
          </div>
        </section>

        <CtaBand />
      </main>
    </>
  );
}

export function FeaturesPage() {
  return (
    <>
      <PageMeta title="Features" description="Explore the music player features described for Sruti." path="/features" />
      <main>
        <PageIntro eyebrow="The listening experience" title={<>Music that feels<br /><span>like yours.</span></>} description="A thoughtful music player for your personal library, playlists and everyday listening." />
        <section className="container section-pad features-page-grid" data-reveal data-stagger>
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article className="feature-detail" key={feature.title} data-reveal>
                <span className="detail-number">0{index + 1}</span>
                <span className="feature-icon"><Icon size={21} /></span>
                <h2>{feature.title}</h2>
                <p>{feature.detail}</p>
              </article>
            );
          })}
        </section>
        <section className="container capability-note" data-reveal>
          <Shield size={18} />
          <p>Feature descriptions are limited to capabilities provided for Sruti. Device compatibility and exact behavior may vary by release.</p>
        </section>
        <CtaBand />
      </main>
    </>
  );
}

export function DownloadStartPage() {
  const [countdown, setCountdown] = useState(8);
  const { state: routeState } = useLocation();
  const requestedUrl = (routeState as { downloadUrl?: string } | null)?.downloadUrl;
  const startUrl = requestedUrl
    ? getOfficialReleaseDownloadUrl(requestedUrl)
    : downloadUrl;

  useEffect(() => {
    if (!startUrl) return;
    const apkUrl = startUrl;
    const interval = window.setInterval(() => {
      setCountdown((current) => {
        if (current <= 1) {
          window.clearInterval(interval);
          window.location.assign(apkUrl);
          return 0;
        }
        return current - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [startUrl]);

  return (
    <>
      <PageMeta
        title="Your download is starting"
        description="Prepare and download the official Sruti Android APK."
        path="/download/start"
        noindex
      />
      <main className="download-start container">
        <span className="eyebrow">Official Android release</span>
        <h1 tabIndex={-1} data-download-start-heading>Your download is<br /><span>starting.</span></h1>
        {startUrl ? (
          <>
            <p>
              Starting automatically in <strong>{countdown}</strong> second{countdown === 1 ? '' : 's'}.
            </p>
            <a className="button button--primary button--large" href={startUrl}>
              Download now <Download size={17} />
            </a>
          </>
        ) : (
          <p className="config-note">A verified APK is not currently available. Please return to the download page.</p>
        )}
        <Link to="/download" className="text-link">Back to download details <ArrowRight size={16} /></Link>
      </main>
    </>
  );
}

export function DownloadPage() {
  const installSteps = [
    hasPublishedRelease
      ? 'Download the current official Sruti APK using the button above.'
      : 'Download the official Sruti APK when a release is available.',
    'Open the downloaded file from your device’s downloads.',
    'Review Android’s installation permission prompt if it appears.',
    'Complete the installation, then open Sruti and start listening.',
  ];
  return (
    <>
      <PageMeta title="Download" description="Get the latest available official Sruti Android APK." path="/download" />
      <main>
        <PageIntro eyebrow="Official Android release" title={<>Your next listen<br /><span>starts here.</span></>} description="Get the latest available version of Sruti for Android. Downloads are published here only when an official release is ready." />
        <section className="container download-layout section-pad" data-reveal>
          <DownloadPanel />
          <aside className="download-aside" data-reveal id="installation">
            <div className="aside-heading"><span className="eyebrow">A few simple steps</span><h2>Install Sruti</h2></div>
            <ol className="install-steps">
              {installSteps.map((step, index) => (
                <li key={step}><span>{String(index + 1).padStart(2, '0')}</span><p>{step}</p></li>
              ))}
            </ol>
            <p className="security-note"><Shield size={16} /> Only install APKs from a source you trust. Never disable Android security protections to install an app.</p>
          </aside>
        </section>
        {releaseHistory.length > 0 && (
          <section className="container release-history section-pad" data-reveal>
            <SectionHeading eyebrow="Past releases" title="Release history" />
            {releaseHistory.map((release) => {
              const releaseUrl = release.isAvailable ? getSafeReleaseUrl(release.apkUrl) : null;
              return (
                <article className="history-row" key={`${release.version}-${release.versionCode}`} data-reveal>
                  <div>
                    <strong>Sruti {release.version}</strong>
                    <span>{release.releaseDate} · {release.releaseChannel}</span>
                  </div>
                  <span>{release.fileSize}</span>
                  <span>{release.minAndroidVersion || 'Compatibility not provided'}</span>
                  {releaseUrl ? (
                    <ReleaseDownloadLink className="release-download-link" downloadHref={releaseUrl}>
                      Download APK <ArrowUpRight size={14} />
                    </ReleaseDownloadLink>
                  ) : <span>Unavailable</span>}
                </article>
              );
            })}
          </section>
        )}
        <div className="container github-releases-link">
          <a href={releaseHistoryUrl} target="_blank" rel="noopener noreferrer">
            View all releases on GitHub <ArrowUpRight size={15} />
          </a>
        </div>
        {hasPublishedRelease && currentRelease.releaseNotes.length > 0 && (
          <section className="container release-notes">
            <h2>In this release</h2>
            <ul>{currentRelease.releaseNotes.map((note) => <li key={note}><Check size={16} />{note}</li>)}</ul>
          </section>
        )}
      </main>
    </>
  );
}

export function ChangelogPage() {
  return (
    <>
      <PageMeta title="What's new" description="Release notes and updates for Sruti." path="/changelog" />
      <main>
        <PageIntro eyebrow="What's new" title={<>A listening experience,<br /><span>always evolving.</span></>} description="A clear record of what’s changed in each official Sruti release." />
        <section className="container section-pad changelog-list">
          {changelog.length ? changelog.map((entry) => (
            <article className="changelog-entry" key={`${entry.version}-${entry.date}`} data-reveal>
              <div className="changelog-version"><span>{entry.type || 'Release'}</span><h2>{entry.version}</h2><p>{entry.date}</p></div>
              <div className="changelog-content">
                {[
                  ['New', entry.features],
                  ['Improved', entry.improvements],
                  ['Fixed', entry.fixes],
                  ['Known issues', entry.knownIssues],
                ].filter(([, values]) => values.length > 0).map(([label, values]) => (
                  <div className="changelog-group" key={label as string}><h3>{label as string}</h3><ul>{(values as string[]).map((value) => <li key={value}>{value}</li>)}</ul></div>
                ))}
                <a className="changelog-release-link" href={getReleasePageUrl(entry.version)} target="_blank" rel="noopener noreferrer">
                  Official GitHub release notes <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          )) : (
            <div className="empty-state">
              <span className="empty-icon"><Music2 size={22} /></span>
              <h2>No release notes yet</h2>
              <p>There are no published Sruti releases to show right now. Check back when the first release is announced.</p>
              <Link to="/download" className="text-link">Visit downloads <ArrowRight size={16} /></Link>
            </div>
          )}
        </section>
      </main>
    </>
  );
}

export function FAQPage() {
  return (
    <>
      <PageMeta title="FAQ & Help" description="Answers about Sruti, music playback, installation and privacy." path="/faq" />
      <main>
        <PageIntro eyebrow="Help center" title={<>A little help<br /><span>for the way you listen.</span></>} description="Answers to common questions about Sruti, installation and the listening experience." />
        <section className="container faq-page section-pad">
          <div className="faq-sidebar" data-reveal>
            <CircleHelp size={21} />
            <h2>Need a hand?</h2>
            <p>Find an answer below, or get in touch with the Sruti team.</p>
            <Link to="/contact" className="text-link">Contact support <ArrowRight size={16} /></Link>
          </div>
          <div className="faq-groups">
            {faqGroups.map((group) => (
              <section className="faq-group" key={group.title} data-reveal>
                <h2>{group.title}</h2>
                <FAQAccordion
                  items={group.items}
                  idPrefix={group.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
                />
              </section>
            ))}
          </div>
        </section>
        <div className="container faq-ad"><AdSlot placement="faq" /></div>
      </main>
    </>
  );
}

export function AboutPage() {
  return (
    <>
      <PageMeta title="About Sruti" description="Learn about Sruti, an Android music player for your personal listening experience." path="/about" />
      <main>
        <PageIntro eyebrow="A note about Sruti" title={<>Your music.<br /><span>Your way.</span></>} description="A modern Android music player, made for a more personal listening experience." />
        <section className="container about-story section-pad">
          <div className="about-visual" data-reveal><AppShowcase /></div>
          <div className="about-copy" data-reveal>
            <span className="eyebrow">The idea</span>
            <h2>Listening should feel personal.</h2>
            <p>Sruti brings music playback, playlists, a personal library and music discovery together in one place.</p>
            <p>Designed for Android, the app is intended to keep the focus on your music. The Sruti app itself remains free of advertisements.</p>
            <div className="about-facts">
              <div><Smartphone size={17} /><span>Made for Android</span></div>
              <div><Headphones size={17} /><span>Personal music experience</span></div>
            </div>
            <ReleaseDownloadLink className="button button--primary">
              Download for Android <Download size={16} />
            </ReleaseDownloadLink>
          </div>
        </section>
        <CtaBand />
      </main>
    </>
  );
}

export function ContactPage() {
  const [validationMessage, setValidationMessage] = useState('');
  const email = site.supportEmail.trim();
  const emailConfigured = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!emailConfigured) {
      setValidationMessage('Support email is not configured yet. Please check back later.');
      return;
    }

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') ?? '').trim();
    const replyTo = String(formData.get('email') ?? '').trim();
    const category = String(formData.get('category') ?? '').trim();
    const subject = String(formData.get('subject') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    const body = [`Name: ${name}`, `Reply-to: ${replyTo}`, `Category: ${category}`, '', message].join('\n');
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject || `Sruti support — ${category}`)}&body=${encodeURIComponent(body)}`;
    setValidationMessage('Your email app should open with a draft. The message has not been sent yet.');
  }

  return (
    <>
      <PageMeta title="Contact & Support" description="Get help with Sruti or send a support inquiry." path="/contact" />
      <main>
        <PageIntro eyebrow="We’re here to help" title={<>Let’s talk<br /><span>music.</span></>} description="Questions, feedback or a little help getting started? Send a note to Sruti support." />
        <section className="container contact-layout section-pad">
          <aside className="contact-card" data-reveal>
            <span className="contact-icon"><Mail size={21} /></span>
            <h2>Contact support</h2>
            <p>For help with the app, installation or privacy questions, use the contact form.</p>
            {emailConfigured ? <a href={`mailto:${email}`} className="text-link">{email} <ArrowUpRight size={15} /></a> : <p className="config-note">Support email is not configured yet.</p>}
            <div className="contact-hours"><span className="status-dot" /> Typically responds by email</div>
          </aside>
          <form className="contact-form" data-reveal onSubmit={handleSubmit}>
            <div className="form-row">
              <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
              <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            </div>
            <div className="form-row">
              <label>Category<select name="category" defaultValue="General question"><option>General question</option><option>Installation help</option><option>Bug report</option><option>Privacy inquiry</option></select></label>
              <label>Subject<input name="subject" required maxLength={150} /></label>
            </div>
            <label>Message<textarea name="message" rows={6} required maxLength={5000} /></label>
            <p className="form-note">This opens your default email app with a draft. Your message is not sent by this website.</p>
            <button type="submit" className="button button--primary" disabled={!emailConfigured}>
              Prepare email <ArrowRight size={16} />
            </button>
            {!emailConfigured && <p className="config-note">The support destination will be available once configured.</p>}
            {validationMessage && <p role="status" className="form-status">{validationMessage}</p>}
          </form>
        </section>
      </main>
    </>
  );
}

export function PrivacyPage() {
  return (
    <>
      <PageMeta title="Privacy Policy" description="Read the Sruti website privacy policy and review current data-practice notes." path="/privacy" />
      <main>
        <PageIntro eyebrow="Legal" title={<>Privacy,<br /><span>with clarity.</span></>} description="How this website may handle information, and what still needs to be confirmed before launch." />
        <article className="container legal-content section-pad" data-reveal>
          <div className="legal-review"><Shield size={18} /><p><strong>Owner review required.</strong> This draft describes areas that must be verified against the deployed website. It is not legal advice or a legally reviewed policy.</p></div>
          <p className="legal-updated">Last reviewed: not provided</p>
          <h2>About this policy</h2>
          <p>This policy concerns the Sruti official website. The data practices of the Android app must be documented separately based on the app’s actual behavior.</p>
          <h2>Server logs</h2>
          <p>The hosting provider may process technical request information such as IP address, request time, browser details and requested resources in server logs. The site owner must confirm the provider, data collected, retention period and applicable safeguards before publication.</p>
          <h2>Cookies, analytics and advertising</h2>
          <p>Advertising scripts are not loaded by default. Ad placements and the Google AdSense loader remain disabled until enabled and configured by the site owner. If advertising is enabled, consent choices will gate loading, and Google may process information or use cookies and similar technologies under its own policies. The owner must review consent requirements and disclosures for every deployment region before activation.</p>
          <h2>Contact information</h2>
          <p>If you contact support using the mailto form, the website prepares a draft in your email application; it does not transmit the message itself. Your email provider processes the message when you choose to send it. Configure and publish the official support contact before launch.</p>
          <h2>Third-party services</h2>
          <p>Links to third-party services may be provided for convenience. Their privacy practices are governed by their own notices. The site owner should list any services actually used in production.</p>
          <h2>Retention and your choices</h2>
          <p>Retention periods and procedures for privacy requests have not been supplied. The site owner must document these details and provide a monitored contact method before treating this policy as final.</p>
          <h2>Changes and inquiries</h2>
          <p>This policy should be updated when website practices change. For privacy inquiries, contact the site owner using the verified address published on the Contact page.</p>
        </article>
      </main>
    </>
  );
}

export function TermsPage() {
  return (
    <>
      <PageMeta title="Terms of Use" description="Read the Sruti website terms of use." path="/terms" />
      <main>
        <PageIntro eyebrow="Legal" title={<>Straightforward<br /><span>terms.</span></>} description="Guidance for using this website and accessing official Sruti releases." />
        <article className="container legal-content section-pad" data-reveal>
          <div className="legal-review"><Shield size={18} /><p><strong>Owner review required.</strong> This informational draft is not legal advice and has not been legally reviewed.</p></div>
          <p className="legal-updated">Effective date: not provided</p>
          <h2>Using this website</h2>
          <p>Use this website lawfully and do not interfere with its operation or attempt unauthorized access to its systems. The site owner should confirm jurisdiction-specific terms before publication.</p>
          <h2>Application downloads</h2>
          <p>Download Sruti only from a source identified as official on this website. Release availability, compatibility and installation requirements may change. Review the information supplied with each release and Android’s prompts before installing.</p>
          <h2>Intellectual property</h2>
          <p>Sruti branding, website content and application materials may be protected by intellectual-property laws. No rights are granted except as expressly stated by the applicable owner or software license.</p>
          <h2>Third-party services</h2>
          <p>This website may link to services operated by others. Sruti does not control their content or availability, and their terms apply to your use of those services.</p>
          <h2>Availability and limitations</h2>
          <p>The website and application are provided subject to availability. To the extent permitted by applicable law, the site owner should define appropriate limitations and remedies in a legally reviewed final version of these terms.</p>
          <h2>Contact</h2>
          <p>For questions about these terms, use the contact details published on the Contact page once verified by the site owner.</p>
        </article>
      </main>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <PageMeta title="Page not found" description="The page you’re looking for could not be found." path="/404" />
      <main className="not-found container">
        <span className="eyebrow">404 · off the track</span>
        <h1>This page<br /><span>isn’t here.</span></h1>
        <p>Looks like this link took a detour. Let’s get you back to the music.</p>
        <Link to="/" className="button button--primary button--large">Back to home <ArrowRight size={16} /></Link>
      </main>
    </>
  );
}
