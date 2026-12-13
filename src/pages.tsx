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
import { AudioWaveform } from './components/AudioWaveform';
import { FAQAccordion } from './components/FAQAccordion';
import { DownloadPanel } from './components/DownloadPanel';
import { PageIntro } from './components/PageIntro';
import { PageMeta } from './components/PageMeta';
import { SectionHeading } from './components/SectionHeading';
import { SectionEyebrow } from './components/SectionEyebrow';
import { MusicDivider } from './components/MusicDivider';
import { ContentLayout } from './components/ContentLayout';
import { ReleaseDownloadLink } from './components/ReleaseDownloadLink';
import { site } from './config/site';
import { emailJs, isEmailJsConfigured } from './config/emailjs';
import { pageSeo } from './config/seo';
import {
  currentRelease,
  downloadUrl,
  getOfficialReleaseDownloadUrl,
  getSafeReleaseUrl,
  hasPublishedRelease,
  releaseHistory,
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
      <PageMeta page={pageSeo.home} />
      <main id="main-content">
        <section className="hero container">
          <div className="hero-atmosphere" aria-hidden="true" data-reveal data-motion-active>
            <span className="hero-light hero-light--one" />
            <span className="hero-light hero-light--two" />
          </div>
          <div className="hero-copy" data-reveal>
            <span className="eyebrow"><span className="eyebrow-dot" /> Sruti · Free Android music player</span>
            <h1 aria-label="Sruti: Your music. Your rules.">
              <span className="hero-line-mask" aria-hidden="true"><span className="hero-line">Your music.</span></span>
              <span className="hero-line-mask" aria-hidden="true"><span className="hero-line hero-line--accent">Your rules.</span></span>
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
            <SectionEyebrow index={1} total={8}>A listening experience that stays yours</SectionEyebrow>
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

        <MusicDivider />
        <section className="spotify-section container section-pad" data-reveal>
          <div className="spotify-copy" data-reveal="left">
            <SectionEyebrow index={2} total={8}>Bring your playlists</SectionEyebrow>
            <h2>Your playlists.<br /><span>A new way to listen.</span></h2>
            <p>Bring supported Spotify playlist information into Sruti. Import track details, check for possible matches in supported music sources and build your listening experience.</p>
            <p className="source-note">Sruti does not transfer Spotify audio, and not every track can be matched. Sruti is not affiliated with or endorsed by Spotify.</p>
            <Link to="/download" className="text-link">Get Sruti for Android <ArrowRight size={16} /></Link>
          </div>
          <ol className="spotify-steps" data-reveal data-stagger>
            <li data-reveal><span>01</span><div><strong>Import</strong><p>Paste a supported Spotify playlist link.</p></div></li>
            <li data-reveal><span>02</span><div><strong>Match</strong><p>Sruti checks available sources and shows tracks that match or could not be resolved.</p></div></li>
            <li data-reveal><span>03</span><div><strong>Listen</strong><p>Play successfully matched tracks through their supported sources.</p></div></li>
          </ol>
        </section>
        <MusicDivider />
        <div className="container marketing-cta" data-reveal>
          <ReleaseDownloadLink className="button button--primary button--large">
            Download Sruti — Free <Download size={17} />
          </ReleaseDownloadLink>
        </div>

        <section className="discovery-section section-pad" data-reveal>
          <div className="container">
            <div className="gallery-heading">
              <SectionEyebrow index={3} total={8}>Search and discover</SectionEyebrow>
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
            <SectionEyebrow index={4} total={8}>Your personal collection</SectionEyebrow>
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
            <SectionEyebrow index={5} total={8}>For the moments offline</SectionEyebrow>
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
        <MusicDivider />

        <section className="listening-section container section-pad" data-reveal>
          <div className="listening-copy">
            <SectionEyebrow index={6} total={8}>The listening experience</SectionEyebrow>
            <h2>Made for the way you listen.</h2>
            <p>Release notes describe artwork-adaptive color details across player controls and app surfaces, bringing your music’s visual character into the Sruti interface.</p>
          </div>
          <div className="listening-proof" data-stagger>
            <article data-reveal><span className="eyebrow">01 / Artwork</span><strong>Colors inspired by album art</strong></article>
            <article data-reveal><span className="eyebrow">02 / Playback</span><strong>Your library, playlists and downloaded tracks</strong></article>
          </div>
        </section>
        <MusicDivider />

        <section className="bento-section section-pad" data-reveal>
          <div className="container">
            <div className="gallery-heading">
              <SectionEyebrow index={7} total={8}>Inside Sruti</SectionEyebrow>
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
            <SectionEyebrow index={8} total={8}>Verified release details</SectionEyebrow>
            <h2>Download with confidence.</h2>
            <p>Release information comes from the official Sruti GitHub releases.</p>
          </div>
          {hasPublishedRelease ? (
            <div className="trust-grid" data-stagger>
              <article data-reveal><span>Latest stable</span><strong>v{currentRelease.version}</strong></article>
              <article data-reveal><span>Android compatibility</span><strong>{currentRelease.minAndroidVersion}</strong></article>
              <article data-reveal><span>APK size</span><strong>{currentRelease.fileSize}</strong></article>
            </div>
          ) : (
            <p className="config-note">A verified APK release is not currently available.</p>
          )}
          <div className="trust-links">
            <Link to="/download#installation" className="text-link">Installation instructions <ArrowRight size={16} /></Link>
          </div>
        </section>

        <CtaBand />
        <section className="from-blog-section container section-pad" aria-labelledby="from-blog-title">
          <div className="from-blog-heading">
            <div>
              <span className="eyebrow">Practical notes</span>
              <h2 id="from-blog-title">From the blog</h2>
            </div>
            <Link to="/blog" className="text-link">All guides <ArrowRight size={16} /></Link>
          </div>
          <p className="from-blog-empty">
            Helpful, practical notes on listening, organizing music and using Sruti.
          </p>
        </section>
      </main>
    </>
  );
}

export function FeaturesPage() {
  return (
    <>
      <PageMeta page={pageSeo.features} />
      <main id="main-content">
        <PageIntro eyebrow="The listening experience" title={<>Music that feels<br /><span>like yours.</span></>} description="A thoughtful music player for your personal library, playlists and everyday listening." />
        <ContentLayout>
          <section className="section-pad features-page-grid" data-reveal data-stagger>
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
          <section className="capability-note" data-reveal>
            <Shield size={18} />
            <p>Feature descriptions are limited to capabilities provided for Sruti. Device compatibility and exact behavior may vary by release.</p>
          </section>
        </ContentLayout>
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
  const countdownCircumference = 2 * Math.PI * 20;
  const countdownOffset = countdownCircumference * (1 - countdown / 8);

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
      <PageMeta page={pageSeo.downloadStart} />
      <main id="main-content" className="download-start container">
        <span className="eyebrow">Official Android release</span>
        <h1 tabIndex={-1} data-download-start-heading>Your download is<br /><span>starting.</span></h1>
        {startUrl ? (
          <>
            <div className="download-start__countdown">
              <svg className="download-start__ring" viewBox="0 0 48 48" aria-hidden="true">
                <circle className="download-start__ring-track" cx="24" cy="24" r="20" />
                <circle
                  className="download-start__ring-progress"
                  cx="24"
                  cy="24"
                  r="20"
                  transform="rotate(-90 24 24)"
                  strokeDasharray={countdownCircumference}
                  strokeDashoffset={countdownOffset}
                />
              </svg>
              <p>
                Starting automatically in <strong>{countdown}</strong> second{countdown === 1 ? '' : 's'}.
              </p>
            </div>
            <a className="button button--primary button--large download-start__manual" href={startUrl}>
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
      <PageMeta page={pageSeo.download} />
      <main id="main-content">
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
      <PageMeta page={pageSeo.changelog} />
      <main id="main-content">
        <PageIntro eyebrow="What's new" title={<>A listening experience,<br /><span>always evolving.</span></>} description="A clear record of what’s changed in each official Sruti release." />
        <ContentLayout>
          <section className="section-pad changelog-list">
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
        </ContentLayout>
      </main>
    </>
  );
}

export function FAQPage() {
  return (
    <>
      <PageMeta page={pageSeo.faq} />
      <main id="main-content">
        <PageIntro eyebrow="Help center" title={<>A little help<br /><span>for the way you listen.</span></>} description="Answers to common questions about Sruti, installation and the listening experience." />
        <ContentLayout>
          <section className="faq-page section-pad">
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
        </ContentLayout>
      </main>
    </>
  );
}

export function AboutPage() {
  const ownerName = site.ownerName.trim();
  const ownerRegion = site.ownerRegion.trim();
  const ownerEmail = (site.ownerContactEmail.trim() || site.supportEmail.trim());

  return (
    <>
      <PageMeta page={pageSeo.about} />
      <main id="main-content">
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
        <section className="container trust-section section-pad">
          <div className="trust-section__copy">
            <span className="eyebrow">About this website</span>
            <h2>What this site is</h2>
            <p>This is an independent website promoting and distributing the Sruti Android app through its official GitHub releases. This website may be supported by advertising when ads are enabled; the Sruti app has no in-app ads.</p>
            <p className="legal-disclosure">This website may display advertising. The Sruti app does not contain ads.</p>
          </div>
          {(ownerName || ownerRegion || ownerEmail) && (
            <div className="trust-section__owner">
              <span className="eyebrow">Site information</span>
              <h2>Who runs this site</h2>
              <dl>
                {ownerName && <><dt>Owner</dt><dd>{ownerName}</dd></>}
                {ownerRegion && <><dt>Region</dt><dd>{ownerRegion}</dd></>}
                {ownerEmail && <><dt>Contact</dt><dd><a href={`mailto:${encodeURIComponent(ownerEmail)}`}>{ownerEmail}</a></dd></>}
              </dl>
            </div>
          )}
        </section>
        <CtaBand />
      </main>
    </>
  );
}

export function ContactPage() {
  const [validationMessage, setValidationMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const email = site.supportEmail.trim() || site.ownerContactEmail.trim();
  const emailConfigured = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const contactAvailable = emailConfigured || isEmailJsConfigured;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

    if (isEmailJsConfigured) {
      setIsSubmitting(true);
      setValidationMessage('');
      try {
        const { default: emailjs } = await import('@emailjs/browser');
        await emailjs.sendForm(
          emailJs.serviceId,
          emailJs.templateId,
          form,
          { publicKey: emailJs.publicKey },
        );
        form.reset();
        setValidationMessage('Your message was sent. Thank you for contacting Sruti.');
      } catch (error) {
        console.error(
          'Unable to send the contact form through EmailJS.',
          error instanceof Error ? error.message : String(error),
        );
        setValidationMessage('Your message could not be sent. Please try again later.');
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    if (!emailConfigured) {
      setValidationMessage('The contact form is not available yet. Please try again later.');
      return;
    }

    const formData = new FormData(form);
    const name = String(formData.get('from_name') ?? '').trim();
    const replyTo = String(formData.get('reply_to') ?? '').trim();
    const category = String(formData.get('category') ?? '').trim();
    const subject = String(formData.get('subject') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();
    const body = [`Name: ${name}`, `Reply-to: ${replyTo}`, `Category: ${category}`, '', message].join('\n');
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject || `Sruti support — ${category}`)}&body=${encodeURIComponent(body)}`;
    setValidationMessage('Your email app should open with a draft. The message has not been sent yet.');
  }

  return (
    <>
      <PageMeta page={pageSeo.contact} />
      <main id="main-content">
        <PageIntro
          eyebrow="We’re here to help"
          title={<>Let’s talk<br /><span>music.</span></>}
          description={contactAvailable
            ? 'Questions, feedback or a little help getting started? Send a note to Sruti support.'
            : 'Questions, feedback or a little help getting started? Review the contact options below.'}
        />
        <section className="container contact-layout section-pad">
          <aside className="contact-card" data-reveal>
            <span className="contact-icon"><Mail size={21} /></span>
            <h2>Contact support</h2>
            <p>{contactAvailable
              ? 'For help with the app, installation or privacy questions, use the contact form.'
              : 'A support email address is not currently available.'}</p>
            {emailConfigured && (
              <>
                <a href={`mailto:${encodeURIComponent(email)}`} className="text-link">{email} <ArrowUpRight size={15} /></a>
                <p className="contact-hours">For support inquiries, replies are sent by email.</p>
              </>
            )}
            {isEmailJsConfigured && (
              <p className="contact-hours">When you submit the form, your name, email, category, subject and message are sent to EmailJS using the configured service and template. The template’s delivery destination is managed in EmailJS.</p>
            )}
            <p className="contact-hours">
              Google is a third-party provider. After you accept, Google Tag Manager loads and tags configured in it, such as Google Analytics, may run and set cookies or similar identifiers. Change your choice using “Privacy choices”; see <a href="https://policies.google.com/privacy" rel="noreferrer">Google’s Privacy Policy</a>.
            </p>
            <Link to="/privacy" className="text-link">Read the privacy policy <ArrowRight size={16} /></Link>
          </aside>
          <form className="contact-form" data-reveal onSubmit={handleSubmit}>
            {!contactAvailable && (
              <p className="config-note" role="status">
                EmailJS settings or a support email address are required before the form can be used.
              </p>
            )}
            <div className="form-row">
              <label>Name<input name="from_name" autoComplete="name" required maxLength={100} /></label>
              <label>Email<input name="reply_to" type="email" autoComplete="email" required maxLength={254} /></label>
            </div>
            <div className="form-row">
              <label>Category<select name="category" defaultValue="General question"><option>General question</option><option>Installation help</option><option>Bug report</option><option>Privacy inquiry</option></select></label>
              <label>Subject<input name="subject" required maxLength={150} /></label>
            </div>
            <label>Message<textarea name="message" rows={6} required maxLength={5000} /></label>
            <p className="form-note">
              {isEmailJsConfigured
                ? 'Submitting sends your name, email, category, subject and message to EmailJS using the configured service and template.'
                : 'The form cannot send messages until EmailJS is configured.'}
            </p>
            <button type="submit" className="button button--primary" disabled={!contactAvailable || isSubmitting}>
              {isSubmitting ? 'Sending…' : isEmailJsConfigured ? 'Send message' : 'Prepare email'}
              <ArrowRight size={16} />
            </button>
            {validationMessage && <p role="status" className="form-status">{validationMessage}</p>}
          </form>
        </section>
      </main>
    </>
  );
}

export function PrivacyPage() {
  const contactEmail = site.ownerContactEmail.trim() || site.supportEmail.trim();

  return (
    <>
      <PageMeta page={pageSeo.privacy} />
      <main id="main-content">
        <PageIntro eyebrow="Legal" title={<>Privacy,<br /><span>with clarity.</span></>} description="A plain-language explanation of this website’s hosting logs, browser consent choice, analytics tags, optional advertising, and contact form." />
        <article className="container legal-content section-pad" data-reveal>
          <p className="legal-updated">Last updated: December 13, 2026</p>
          <p className="legal-updated">Last reviewed: December 9, 2026</p>
          <h2>Information handled by this website</h2>
          <p>The website is hosted on Render. When a page is requested, Render may process technical information in its hosting logs, including your IP address, browser or device details, request time and requested page or resource. Google Tag Manager and any tags configured inside it are controlled separately by the consent choice described below.</p>
          <h2>Contact form</h2>
          <p>When you submit the contact form, your name, email address, category, subject and message are sent from your browser to EmailJS using the configured service and template for delivery. The template’s delivery destination is managed in the EmailJS account; this website’s code does not specify the recipient address. The website does not store submitted messages. EmailJS processes the submitted information under its <a href="https://www.emailjs.com/legal/privacy-policy/" rel="noreferrer">privacy policy</a>.</p>
          <h2>Privacy choices and browser storage</h2>
          <p>When the site’s lightweight consent banner is used, your accept or reject choice is stored in this browser’s local storage under a site-specific key. If a certified consent management platform is configured instead, it manages the choice through its consent interface. Use the “Privacy choices” control in the footer to revisit your choice.</p>
          <h2>Google Tag Manager and analytics tags</h2>
          <p>Google Tag Manager is loaded only after you accept the consent choice. The tags the site owner configures inside that container—for example, Google Analytics—may then run and may set cookies or similar identifiers. The specific tags can change, so this policy does not claim that a particular analytics product is currently used. Google acts as a third-party provider; see <a href="https://policies.google.com/privacy" rel="noreferrer">Google’s Privacy Policy</a>. You can change or withdraw your choice using “Privacy choices” in the footer. Tags will not be loaded on a later page visit unless consent is granted again.</p>
          <h2>Advertising and third-party technologies</h2>
          <p>The Google AdSense verification script is included in the page head and may load before you make a privacy choice so Google can verify this site. No display ad-unit IDs are currently configured, so this site does not currently request display ads. If approved display slots are configured, ads may be served through Google AdSense; the optional rewarded download flow may use Google Ad Manager when its inventory is configured. Google and other advertising vendors may use cookies or similar technologies to serve or measure ads, including ads based on prior visits to this or other sites. Where required, ad requests and personalization depend on the applicable consent choice. The optional rewarded ad flow is not required to download the app; choosing not to watch it continues to the standard download flow.</p>
          <p>Learn more in <a href="https://policies.google.com/technologies/partner-sites" rel="noreferrer">How Google uses information from sites or apps that use its services</a>. You can review or change Google ad personalization in <a href="https://adssettings.google.com/" rel="noreferrer">Google Ads Settings</a>. Additional opt-out information is available from <a href="https://www.aboutads.info/choices/" rel="noreferrer">aboutads.info</a> and <a href="https://www.youronlinechoices.eu/" rel="noreferrer">youronlinechoices.eu</a>. These third-party controls are subject to their own terms and availability.
          </p>
          <h2>Third-party downloads and links</h2>
          <p>The Android APK download is provided by GitHub Releases. Following that link takes you to a third-party service, which processes information under its own privacy policy. Other links on this site may also take you to services outside our control.</p>
          <h2>Children</h2>
          <p>This website is not directed to children under 13, or under 16 where that is the applicable age under local law. The site does not knowingly seek personal information from children through its own forms.</p>
          <h2>Retention and privacy rights</h2>
          <p>Hosting log retention is managed by Render under its policies and settings; this website does not set a separate log-retention period. The website does not store contact-form submissions. If you send a message through EmailJS, that provider may process the form fields under its privacy policy and service settings. Where privacy law gives you rights to access, correct or request deletion of personal information, you may contact the site owner. Third-party providers handle data they receive under their own practices.</p>
          {contactEmail ? (
            <p>For privacy requests, contact <a href={`mailto:${encodeURIComponent(contactEmail)}`}>{contactEmail}</a>.</p>
          ) : (
            <p>For privacy requests, use the Contact page to check whether a contact address is available.</p>
          )}
          <h2>Updates to this policy</h2>
          <p>Changes will be reflected on this page with an updated date. Check this page again if the website’s hosting, consent tools or advertising configuration changes.</p>
          <aside className="app-privacy-note">
            <h2>About the Sruti Android app</h2>
            <p>This policy describes the website only. It does not describe the Android app’s data practices.</p>
          </aside>
        </article>
      </main>
    </>
  );
}

export function TermsPage() {
  const contactEmail = site.ownerContactEmail.trim() || site.supportEmail.trim();
  const ownerRegion = site.ownerRegion.trim();

  return (
    <>
      <PageMeta page={pageSeo.terms} />
      <main id="main-content">
        <PageIntro eyebrow="Legal" title={<>Straightforward<br /><span>terms.</span></>} description="Guidance for using this website and accessing official Sruti releases." />
        <article className="container legal-content section-pad" data-reveal>
          {!site.legalReviewed && (
            <div className="legal-review"><Shield size={18} /><p><strong>Owner review required.</strong> These terms must be checked against the owner’s actual deployment and applicable legal requirements before being treated as final.</p></div>
          )}
          <p className="legal-updated">Last updated: December 9, 2026</p>
          <h2>Using this website</h2>
          <p>Use this website lawfully. Do not disrupt the website, attempt unauthorized access, or use its content in a way that violates applicable law.</p>
          <h2>Application downloads</h2>
          <p>You choose whether to download and install the APK, and do so at your own risk. Use only the official <a href="https://github.com/Darknight4433/Sruti_app/releases" rel="noreferrer">Sruti GitHub Releases</a> and, when a checksum is published, compare it with the downloaded file before installing. Review Android’s warnings and the release’s compatibility information. Availability and compatibility may change.</p>
          <h2>Third-party services</h2>
          <p>This website links to or discusses third-party services including GitHub, Spotify, JioSaavn and Jamendo. These services are operated independently; Sruti is not affiliated with or endorsed by them. Their services and terms are controlled by their respective providers. Spotify audio is not transferred by playlist import, and the website does not encourage unauthorized downloading.</p>
          <h2>Intellectual property</h2>
          <p>Website text, design and branding are protected by applicable intellectual-property laws. Sruti app use and distribution are also subject to the app’s applicable license and release terms. These terms do not grant rights to third-party names, marks or content.</p>
          <h2>Availability and limitations</h2>
          <p>The website and links may be unavailable, changed or discontinued. To the extent permitted by law, the website is provided as available without guarantees, and its operators are not liable for indirect or consequential loss arising from its use. Nothing in these terms limits rights or liability that cannot lawfully be limited.</p>
          {ownerRegion && <><h2>Governing law</h2><p>These terms are governed by the laws applicable in {ownerRegion}, except where mandatory consumer-protection law provides otherwise.</p></>}
          <h2>Contact</h2>
          {contactEmail
            ? <p>For questions about these terms, contact <a href={`mailto:${encodeURIComponent(contactEmail)}`}>{contactEmail}</a>.</p>
            : <p>For questions about these terms, visit the <Link to="/contact">Contact page</Link>.</p>}
        </article>
      </main>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <PageMeta page={pageSeo.notFound} />
      <main id="main-content" className="not-found container">
        <span className="eyebrow">404 · off the track</span>
        <h1>This page<br /><span>isn’t here.</span></h1>
        <p>Looks like this link took a detour. Let’s get you back to the music.</p>
        <Link to="/" className="button button--primary button--large">Back to home <ArrowRight size={16} /></Link>
      </main>
    </>
  );
}
