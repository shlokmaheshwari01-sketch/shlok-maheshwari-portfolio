import './theme.js';
import gsap from 'gsap';
import { initExperience } from './experience.js';
import { initContact } from './contact.js';
import { initProjects, closeProjectModal } from './projects.js';
import { initEducation } from './education.js';

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const sections = [...document.querySelectorAll('main > section')];
const links = document.querySelectorAll('[data-section]');
const modalOpen = () =>
  document.querySelector(
    'dialog[open],.project-modal.is-open,.resume-modal.is-open,.mobile-drawer.is-active',
  );
const mountTimeline = initExperience();
initContact();
initEducation();
initProjects();

// Native scrolling keeps tall sections usable on short screens and touch devices.
history.scrollRestoration = 'manual';
let active = -1,
  target = null,
  timer;
const current = () =>
  Math.max(
    0,
    sections.findLastIndex((s) => s.getBoundingClientRect().top <= innerHeight * 0.38),
  );
function highlight(i) {
  if (i === active) return;
  active = i;
  sections.forEach((s, n) => s.classList.toggle('is-active', n === i));
  links.forEach((a) => {
    const selected = a.dataset.section === sections[i].id;
    a.classList.toggle('is-active', selected);
    if (selected) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
  window.backgroundScene?.transitionToSection(i);
}
function settle() {
  target = null;
  highlight(current());
  if (!modalOpen()) history.replaceState(null, '', '#' + sections[active].id);
}
function scrollToSection(id, push = true, smooth = true) {
  const el = sections.find((s) => s.id === id) || sections[0];
  target = el;
  const hash = '#' + el.id;
  if (location.hash !== hash) history[push ? 'pushState' : 'replaceState'](null, '', hash);
  highlight(sections.indexOf(el));
  el.scrollIntoView({ behavior: smooth && !motion.matches ? 'smooth' : 'instant' });
  clearTimeout(timer);
  timer = setTimeout(settle, 1100);
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  scrollToSection(a.hash.slice(1));
});
const down = document.getElementById('hero-scroll-btn');
down.onclick = () => scrollToSection('experience');
down.onkeydown = (e) => {
  if (['Enter', ' '].includes(e.key)) {
    e.preventDefault();
    down.click();
  }
};
window.addEventListener(
  'scroll',
  () => {
    if (!target) highlight(current());
    clearTimeout(timer);
    timer = setTimeout(settle, 180);
  },
  { passive: true },
);
window.addEventListener('popstate', () => {
  document.querySelector('dialog[open]')?.close();
  closeProjectModal();
  document.querySelector('.resume-modal.is-open #resume-modal-close')?.click();
  scrollToSection(location.hash.slice(1), false, false);
});
window.addEventListener('keydown', (e) => {
  if (
    modalOpen() ||
    e.altKey ||
    e.metaKey ||
    e.ctrlKey ||
    e.target.matches('input,textarea,select,summary')
  )
    return;
  const i = { Home: 0, End: 4, PageDown: active + 1, PageUp: active - 1 }[e.key];
  if (sections[i] && sections[active].offsetHeight <= innerHeight + 2) {
    e.preventDefault();
    scrollToSection(sections[i].id);
  }
});
// Keep keyboard focus inside custom overlays, including while switching case studies.
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Tab' || document.querySelector('dialog[open]')) return;
  const box = document.querySelector('.project-modal.is-open,.resume-modal.is-open');
  if (!box) return;
  const items = [...box.querySelectorAll('button,a[href],iframe')].filter(
    (x) => x.getClientRects().length,
  );
  const first = items[0],
    last = items.at(-1);
  if (
    !box.contains(document.activeElement) ||
    (e.shiftKey ? document.activeElement === first : document.activeElement === last)
  ) {
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
  }
});
scrollToSection(location.hash.slice(1), false, false);
if (!motion.matches) {
  if (active === 0)
    gsap.from('.hero__content > *', {
      opacity: 0,
      y: 14,
      stagger: 0.065,
      duration: 0.58,
      ease: 'power3.out',
      clearProps: 'opacity,transform',
    });
  const reveal = new IntersectionObserver((entries) =>
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        gsap.from(entry.target, { y: 14, opacity: 0, duration: 0.46, clearProps: 'opacity,transform' });
        reveal.unobserve(entry.target);
      }
    }),
  );
  document
    .querySelectorAll('.section__header,.education-card,.contact-card')
    .forEach((el) => reveal.observe(el));
}
async function graphics() {
  const nextPaint = () =>
    new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  await nextPaint();
  const context = document
    .querySelector('#bg-canvas')
    .getContext('webgl2', { alpha: true, antialias: true });
  if (!context) throw Error('WebGL unavailable');
  const [{ initBackgroundScene }, { initHeroCanvas }] = await Promise.all([
    import('./3d/background-scene.js'),
    import('./hero-canvas.js'),
  ]);
  await nextPaint();
  const scene = initBackgroundScene(context);
  if (active) scene.transitionToSection(active);
  await nextPaint();
  const hero = initHeroCanvas(document.querySelector('#hero-canvas'));
  if (motion.matches) document.querySelector('#hero-canvas canvas').style.opacity = 1;
  else hero.fadeIn();
  const lazy = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        lazy.disconnect();
        mountTimeline().catch(() => (document.querySelector('#experience-timeline-track').hidden = true));
      }
    },
    { threshold: 0.04 },
  );
  lazy.observe(sections[1]);
}
graphics().catch(() => document.body.classList.add('fallback'));
