import { createTimeline, stagger } from 'animejs';

type HeroTimelineOptions = {
  root: HTMLElement;
  isMobile: boolean;
};

export function playHeroTimeline({ root, isMobile }: HeroTimelineOptions) {
  const hero = root.querySelector<HTMLElement>('.hero');
  if (!hero) return;

  const copy = hero.querySelector<HTMLElement>('.hero-copy');
  const atmosphere = hero.querySelector<HTMLElement>('.hc-atmosphere');
  const core = hero.querySelector<HTMLElement>('.hc-core');
  if (!copy) return;

  const eyebrow = copy.querySelector<HTMLElement>('.eyebrow');
  const lines = Array.from(copy.querySelectorAll<HTMLElement>('.hero-line'));
  const promise = copy.querySelector<HTMLElement>('.hero-promise');
  const description = copy.querySelector<HTMLElement>(':scope > p:not(.hero-promise)');
  const actions = Array.from(copy.querySelectorAll<HTMLElement>('.hero-actions > *'));
  const trustline = copy.querySelector<HTMLElement>('.hero-trustline');
  const audioWaveform = hero.querySelector<HTMLElement>('.audio-waveform');

  const timeline = createTimeline({
    autoplay: false,
    defaults: { ease: 'out(4)' },
  });

  if (atmosphere) {
    timeline.add(atmosphere, {
      opacity: [0, 1],
      duration: 900,
    }, 0);
  }

  if (eyebrow) {
    timeline.add(eyebrow, {
      y: [10, 0],
      duration: 520,
    }, 30);
  }

  if (lines.length) {
    timeline.add(lines, {
      y: [isMobile ? 18 : 28, 0],
      delay: stagger(isMobile ? 85 : 105),
      duration: isMobile ? 560 : 680,
    }, 100);
  }

  if (promise) {
    timeline.add(promise, {
      y: [10, 0],
      duration: 440,
    }, 290);
  }

  if (description) {
    timeline.add(description, {
      y: [12, 0],
      duration: 520,
    }, 340);
  }

  if (core) {
    timeline.add(core, {
      scale: [0.88, 1],
      duration: isMobile ? 760 : 920,
    }, 140);
  }

  if (actions.length) {
    timeline.add(actions, {
      y: [8, 0],
      delay: stagger(65),
      duration: 440,
    }, 455);
  }

  if (trustline) {
    timeline.add(trustline, {
      y: [8, 0],
      duration: 400,
    }, 525);
  }

  if (audioWaveform) {
    timeline.add(audioWaveform, {
      opacity: [0, 0.68],
      duration: 520,
    }, 420);
  }

  timeline.play();
  return timeline;
}
