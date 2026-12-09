import { animate, onScroll, stagger } from 'animejs';
import type { Scope } from 'animejs';

export function animateAmbientMotion(root: HTMLElement, isMobile: boolean, scope: Scope) {
  const orbits = Array.from(root.querySelectorAll<HTMLElement>('[data-motion-orbit]'));
  const pulses = Array.from(root.querySelectorAll<HTMLElement>('[data-motion-pulse]'));
  const floaters = Array.from(root.querySelectorAll<HTMLElement>('[data-motion-float]'));
  const targets = [...orbits, ...pulses, ...floaters];
  const animations: Array<ReturnType<typeof animate> | undefined> = targets.map(() => undefined);

  function play(index: number) {
    if (animations[index]) return;
    const element = targets[index];
    animations[index] = scope.execute(() => {
      if (index < orbits.length) {
        return animate(element, {
          rotate: [0, index % 2 === 0 ? 360 : -360],
          duration: (isMobile ? 26000 : 18000) + (index % 4) * 4200,
          ease: 'linear',
          loop: true,
          autoplay: false,
        });
      }

      if (index < orbits.length + pulses.length) {
        return animate(element, {
          scale: [0.86, 1.12],
          opacity: [0.24, 0.72],
          duration: (isMobile ? 3000 : 2400) + (index % 3) * 350,
          ease: 'inOut(2)',
          alternate: true,
          loop: true,
          autoplay: false,
        });
      }

      const isHeroFrame = element.matches('.app-screen-visual--hero .app-screen-visual__frame');
      return animate(element, {
        translateY: isHeroFrame ? [-6, 6] : [index % 2 === 0 ? -6 : 5, index % 2 === 0 ? 6 : -5],
        duration: isHeroFrame ? 8000 : (isMobile ? 5800 : 4600) + (index % 4) * 550,
        ease: 'inOut(2)',
        alternate: true,
        loop: true,
        autoplay: false,
      });
    });
    if (!document.hidden) animations[index]?.play();
  }

  const active = new Set<number>();
  const observer = typeof IntersectionObserver === 'undefined'
    ? undefined
    : new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const index = targets.indexOf(entry.target as HTMLElement);
        if (index < 0) continue;
        if (entry.isIntersecting) {
          active.add(index);
          play(index);
        } else {
          active.delete(index);
          animations[index]?.pause();
        }
      }
    }, { rootMargin: '120px' });

  if (observer) targets.forEach((element) => observer.observe(element));
  else targets.forEach((_, index) => {
    active.add(index);
    play(index);
  });

  return {
    pause: () => animations.forEach((animation) => animation?.pause()),
    resume: () => active.forEach((index) => play(index)),
    revert: () => {
      observer?.disconnect();
      animations.forEach((animation) => animation?.revert());
    },
  };
}

export function animateScrollReveals(root: HTMLElement, isMobile: boolean, scope: Scope) {
  const hero = root.querySelector('.hero');
  const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    .filter((element) => !hero?.contains(element));

  const staggerChildren = new Set<HTMLElement>();
  for (const target of targets) {
    if (!target.hasAttribute('data-stagger')) continue;
    target.querySelectorAll<HTMLElement>(':scope > [data-reveal]').forEach((child) => {
      staggerChildren.add(child);
    });
  }

  if (typeof IntersectionObserver === 'undefined') {
    targets.forEach((element) => element.classList.add('is-visible'));
    return () => {};
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      const element = entry.target as HTMLElement;
      element.classList.remove('motion-pending');
      element.classList.add('is-visible');
      observer.unobserve(element);
      const direction = element.dataset.reveal;
      const offset = isMobile ? 9 : 18;
      const from = direction === 'left'
        ? { opacity: 0, x: -offset }
        : direction === 'right'
          ? { opacity: 0, x: offset }
          : direction === 'scale'
            ? { opacity: 0, scale: 0.96 }
            : { opacity: 0, y: offset };

      if (element.hasAttribute('data-stagger')) {
        const children = Array.from(element.querySelectorAll<HTMLElement>(':scope > [data-reveal]'));
        if (children.length) {
          children.forEach((child) => child.classList.remove('motion-pending'));
          scope.execute(() => {
            animate(children, {
              ...from,
              opacity: [from.opacity ?? 0, 1],
              x: 'x' in from ? [from.x as number, 0] : 0,
              y: 'y' in from ? [from.y as number, 0] : 0,
              scale: 'scale' in from ? [from.scale as number, 1] : 1,
              delay: stagger(isMobile ? 35 : 60),
              duration: isMobile ? 440 : 560,
              ease: 'out(4)',
            });
          });
        }
      } else {
        scope.execute(() => {
          animate(element, {
            ...from,
            opacity: [from.opacity ?? 0, 1],
            x: 'x' in from ? [from.x as number, 0] : 0,
            y: 'y' in from ? [from.y as number, 0] : 0,
            scale: 'scale' in from ? [from.scale as number, 1] : 1,
            duration: isMobile ? 440 : 560,
            ease: 'out(4)',
          });
        });
      }
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });

  const viewportHeight = window.innerHeight;
  targets
    .filter((element) => !staggerChildren.has(element))
    .forEach((element) => {
      if (element.getBoundingClientRect().top < viewportHeight) return;
      element.classList.add('motion-pending');
      observer.observe(element);
    });

  staggerChildren.forEach((element) => {
    if (element.getBoundingClientRect().top >= viewportHeight) {
      element.classList.add('motion-pending');
    }
  });

  return () => observer.disconnect();
}

export function animateScrollParallax(root: HTMLElement, isMobile: boolean, scope: Scope) {
  const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-scroll-parallax]'));
  const animations = targets.map((target, index) => scope.execute(() => animate(target, {
    translateY: [isMobile ? -8 : -18, isMobile ? 8 : 18],
    ease: 'linear',
    autoplay: onScroll({ target, sync: true }),
    delay: index * 35,
  })));

  return () => animations.forEach((animation) => animation.revert());
}

export function animateClickFeedback(root: HTMLElement, scope: Scope) {
  const ripples = new Set<HTMLElement>();

  function addRipple(target: HTMLElement, x: number, y: number) {
    if (target.matches(':disabled, [aria-disabled="true"]')) return;
    const bounds = target.getBoundingClientRect();
    const diameter = Math.hypot(bounds.width, bounds.height) * 1.5;
    const ripple = document.createElement('span');
    ripple.className = 'motion-ripple';
    ripple.style.width = `${diameter}px`;
    ripple.style.height = `${diameter}px`;
    ripple.style.left = `${x - bounds.left - diameter / 2}px`;
    ripple.style.top = `${y - bounds.top - diameter / 2}px`;
    target.classList.add('motion-ripple-host');
    target.append(ripple);
    ripples.add(ripple);

    scope.execute(() => animate(ripple, {
      scale: [0.18, 1],
      opacity: [0.24, 0],
      duration: 480,
      ease: 'out(3)',
      onComplete: () => {
        ripples.delete(ripple);
        ripple.remove();
      },
    }));
  }

  function handlePointerDown(event: PointerEvent) {
    if (event.button !== 0 || event.pointerType === 'touch' && event.isPrimary === false) return;
    const target = event.target instanceof Element
      ? event.target.closest<HTMLElement>('.button, .faq-question, .menu-toggle')
      : null;
    if (target) addRipple(target, event.clientX, event.clientY);
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.repeat || event.key !== 'Enter' && event.key !== ' ') return;
    const target = event.target instanceof Element
      ? event.target.closest<HTMLElement>('.button, .faq-question, .menu-toggle')
      : null;
    if (!target) return;
    const bounds = target.getBoundingClientRect();
    addRipple(target, bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
  }

  root.addEventListener('pointerdown', handlePointerDown);
  root.addEventListener('keydown', handleKeyDown);

  return () => {
    root.removeEventListener('pointerdown', handlePointerDown);
    root.removeEventListener('keydown', handleKeyDown);
    ripples.forEach((ripple) => ripple.remove());
    ripples.clear();
  };
}
