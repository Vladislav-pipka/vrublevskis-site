import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduce && root.classList.contains('motion')) {
  gsap.registerPlugin(ScrollTrigger);

  // Smooth wheel scrolling, the same feel as the reference site. Touch scrolling stays native.
  const lenis = new Lenis({ lerp: 0.11 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // In-page links (/#work etc.) glide instead of jumping.
  document.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash || url.hash === '#main') return;
    const target = document.querySelector<HTMLElement>(url.hash);
    if (!target) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: -72, duration: 1.4 });
    history.pushState(null, '', url.hash);
  });

  initReveals();
  initHero();
  initMarquee();
  initStack();
  initChapters();
  initCounters();
  initProcess();

  addEventListener('load', () => ScrollTrigger.refresh());
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

/** Fade-and-rise for headings, cards and blocks marked with data-reveal / data-reveal-group. */
function initReveals() {
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 36,
      opacity: 0,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });
  gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
    gsap.from(group.children, {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: 'expo.out',
      stagger: 0.08,
      scrollTrigger: { trigger: group, start: 'top 85%', once: true },
    });
  });
}

/** The hero drifts up and fades as you leave it. */
function initHero() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return;
  const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.6 };
  gsap.to(hero.querySelector('[data-hero-text]'), { y: -90, opacity: 0.25, ease: 'none', scrollTrigger: st });
  gsap.to(hero.querySelector('[data-chat]'), { y: -150, rotate: -2.5, ease: 'none', scrollTrigger: st });
}

/** Endless band that speeds up with scroll velocity and turns around when you scroll up. */
function initMarquee() {
  const track = document.querySelector<HTMLElement>('[data-marquee-track]');
  if (!track) return;
  const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 });
  let direction = 1;
  ScrollTrigger.create({
    onUpdate(self) {
      const v = self.getVelocity();
      if (self.direction !== direction) direction = self.direction;
      gsap.to(loop, {
        timeScale: direction * Math.min(1 + Math.abs(v) / 400, 6),
        duration: 0.25,
        overwrite: true,
        onComplete: () => {
          gsap.to(loop, { timeScale: direction, duration: 1.2, ease: 'power2.out' });
        },
      });
    },
  });
  new IntersectionObserver(([e]) => (e.isIntersecting ? loop.resume() : loop.pause())).observe(track);
}

/** Case cards pin one after another; the card underneath shrinks back as the next slides over it. */
function initStack() {
  const mm = gsap.matchMedia();
  mm.add('(min-width: 961px)', () => {
    const cards = gsap.utils.toArray<HTMLElement>('[data-stack-card]');
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      gsap.fromTo(card, { scale: 1, filter: 'brightness(1)' }, {
        scale: 0.93,
        filter: 'brightness(0.94)',
        ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom-=80', end: 'top 140', scrub: true },
      });
    });
  });
}

/** The pinned "one project at a time" stage, modelled on the reference site. */
function initChapters() {
  const section = document.querySelector<HTMLElement>('[data-chapters]');
  if (!section) return;
  const stage = section.querySelector<HTMLElement>('[data-stage]')!;
  const chapters = gsap.utils.toArray<HTMLElement>('[data-chapter]', section);
  const glows = gsap.utils.toArray<HTMLElement>('[data-glow]', section);
  const count = section.querySelector<HTMLElement>('[data-count]')!;
  const bar = section.querySelector<HTMLElement>('[data-bar]')!;
  if (!chapters.length) return;

  section.classList.add('is-pinned');

  // Start loading every screenshot a little before the stage arrives, so nothing wipes in empty.
  const imgs = Array.from(section.querySelectorAll<HTMLImageElement>('img'));
  ScrollTrigger.create({
    trigger: section,
    start: 'top 250%',
    once: true,
    onEnter: () => imgs.forEach((img) => (img.loading = 'eager')),
  });
  const mobile = matchMedia('(max-width: 860px)').matches;

  // Starting state: only the first chapter is shown, in black and white.
  chapters.forEach((ch, i) => {
    const text = ch.querySelector('[data-chapter-text]');
    const media = ch.querySelector('[data-chapter-media]');
    gsap.set(ch.querySelector('[data-color]'), { clipPath: 'inset(100% 0% 0% 0%)' });
    gsap.set(ch.querySelector('[data-line]'), { top: '100%', opacity: 1 });
    if (i > 0) {
      gsap.set(text, { autoAlpha: 0, y: 70 });
      gsap.set(media, { clipPath: 'inset(100% 0% 0% 0%)' });
    }
  });
  gsap.set(glows, { opacity: 0 });
  gsap.set(glows[0], { opacity: 0.55 });

  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  chapters.forEach((ch, i) => {
    const color = ch.querySelector('[data-color]');
    const line = ch.querySelector('[data-line]');
    const label = `c${i}`;
    if (i > 0) {
      const prev = chapters[i - 1];
      tl.addLabel(label)
        .to(prev.querySelector('[data-chapter-text]'), { autoAlpha: 0, y: -70, duration: 0.5, ease: 'power2.in' }, label)
        .to(prev.querySelector('[data-chapter-media]'), { scale: 0.94, opacity: 0, duration: 0.7 }, label)
        .to(ch.querySelector('[data-chapter-media]'), { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'power2.inOut' }, label)
        .fromTo(ch.querySelector('[data-chapter-media] .frame'), { scale: 1.08 }, { scale: 1, duration: 0.9, ease: 'power2.out' }, label)
        .to(ch.querySelector('[data-chapter-text]'), { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out' }, `${label}+=0.3`)
        .to(glows[i - 1], { opacity: 0, duration: 0.8 }, label)
        .to(glows[i], { opacity: 0.55, duration: 0.8 }, label);
    }
    // Black and white to colour, with a glowing line moving up the screen.
    tl.to(color, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 }, i > 0 ? '>-0.05' : 0.15).to(
      line,
      { top: '0%', duration: 1 },
      '<',
    );
    tl.to(line, { opacity: 0, duration: 0.15 }, '>');
    tl.to({}, { duration: 0.35 }); // a short hold on the finished picture
  });

  const steps = chapters.length;
  ScrollTrigger.create({
    trigger: stage,
    start: 'top top',
    end: `+=${steps * (mobile ? 85 : 95)}%`,
    pin: true,
    scrub: 0.8,
    animation: tl,
    anticipatePin: 1,
    onUpdate(self) {
      const i = Math.min(steps - 1, Math.floor(self.progress * steps * 0.999));
      count.textContent = String(i + 1).padStart(2, '0');
      gsap.set(bar, { scaleX: self.progress });
    },
  });
}

/** Numbers in the proof strip count up once. */
function initCounters() {
  gsap.utils.toArray<HTMLElement>('[data-count-to]').forEach((el) => {
    const to = Number(el.dataset.countTo);
    const suffix = el.dataset.suffix ?? '';
    const obj = { v: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () =>
        gsap.to(obj, {
          v: to,
          duration: 1.4,
          ease: 'power3.out',
          onUpdate: () => (el.textContent = Math.round(obj.v) + suffix),
        }),
    });
  });
}

/** The process line draws itself as you scroll, and each step lights up when the line reaches it. */
function initProcess() {
  const list = document.querySelector<HTMLElement>('[data-steps]');
  if (!list) return;
  const line = list.querySelector<HTMLElement>('[data-steps-line]');
  const items = gsap.utils.toArray<HTMLElement>('[data-step]', list);
  if (line) {
    gsap.fromTo(
      line,
      { scaleX: 0 },
      { scaleX: 1, ease: 'none', scrollTrigger: { trigger: list, start: 'top 75%', end: 'bottom 55%', scrub: 0.5 } },
    );
  }
  items.forEach((item, i) => {
    gsap.from(item, {
      y: 40,
      opacity: 0,
      duration: 0.9,
      ease: 'expo.out',
      scrollTrigger: { trigger: list, start: `top ${78 - i * 6}%`, once: true },
    });
  });
}
