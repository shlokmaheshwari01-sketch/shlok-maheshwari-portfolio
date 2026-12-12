import gsap from 'gsap';
import { roles } from './experience-data.js';
const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const label = (d) => (d ? months[Number(d.slice(5)) - 1] + ' ' + d.slice(0, 4) : 'Present');
const period = (r) => label(r.start) + ' – ' + label(r.end);
function companyMark({ logo }) {
  return `<span class="company-mark" style="--plate:${logo.plate || 'var(--bg-secondary)'}">
    <img src="${logo.src}" width="${logo.width}" height="${logo.height}" alt="" loading="lazy">
    ${logo.light ? `<img src="${logo.light}" width="${logo.width}" height="${logo.height}" alt="" loading="lazy">` : ''}
  </span>`;
}
export function initExperience() {
  const nav = document.querySelector('#role-nav'),
    panel = document.querySelector('#experience-detail');
  const cal = document.querySelector('#calendar');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active = 0,
    scene;
  nav.innerHTML =
    roles.map((r, i) => `<button data-role="${i}">${r.name}</button>`).join('') +
    '<button data-calendar>Calendar ↗</button>';
  function select(index) {
    active = index;
    const r = roles[index];
    scene?.focusNode(index, reduced.matches ? 0 : 0.55);
    nav.querySelectorAll('[data-role]').forEach((b, i) => b.setAttribute('aria-pressed', i === index));
    panel.innerHTML = `
    <div class="role-head">
    ${companyMark(r)}
    <div class="role-heading"><h3>${r.company}</h3><h4>${r.role}</h4></div>
    <button data-calendar class="period" aria-label="Open experience calendar, ${period(r)}">${period(r)} ↗</button>
    <p>${r.summary}</p>
    </div>
    <div class="key-impact">
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M10.3 0 1.7 9h5.1L5.7 16l8.6-9H9.2z"/></svg>
      <span>Key impact</span><strong>${r.impact}</strong>
    </div>
    <ul>${r.points
      .slice(0, 2)
      .map((t) => '<li>' + t + '</li>')
      .join('')}</ul>
    <details><summary>More about this role</summary><ul>${r.points
      .slice(2)
      .map((t) => '<li>' + t + '</li>')
      .join('')}</ul></details>
    <div class="role-skills">${r.skills.map((s) => '<span>' + s + '</span>').join('')}</div>`;
    if (!reduced.matches)
      gsap.fromTo(panel, { opacity: 0.4, y: 8 }, { opacity: 1, y: 0, duration: 0.32, overwrite: true });
  }
  select(0);
  const now = new Date(),
    last = Math.max(2026, now.getFullYear());
  const first = Math.min(...roles.map((r) => Number(r.start.slice(0, 4))));
  const row = (year) =>
    months
      .map((month, m) => {
        const date = year + '-' + String(m + 1).padStart(2, '0');
        const i = roles.findIndex(
          (r) =>
            r.start <= date &&
            date <= (r.end || last + '-' + String(now.getMonth() + 1).padStart(2, '0')),
        );
        return i < 0
          ? `<span>${month}</span>`
          : `<button data-role="${i}" aria-label="${month} ${year}, ${roles[i].company}">${month}<strong>${roles[i].short}</strong></button>`;
      })
      .join('');
  cal.innerHTML = `<button class="x" aria-label="Close calendar">✕</button>
 <span class="section-tag">CAREER TIMELINE · ${first} – ${last}</span><h2 id="calendar-title">Experience Calendar</h2>
 ${Array.from({ length: last - first + 1 }, (_, i) => '<h3>' + (first + i) + '</h3><div class="months">' + row(first + i) + '</div>').join('')}
 <div class="tracks">${roles
   .map(
     (r, i) =>
       `<button data-role="${i}"><b>${companyMark(r)}${r.company}</b><span>${r.role}</span>${period(r)}</button>`,
   )
   .reverse()
   .join('')}</div>`;
  cal.querySelector('.x').onclick = () => cal.close();
  cal.onclick = (e) => {
    if (e.target === cal && !e.target.matches(':hover')) cal.close();
  };
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-calendar]')) cal.showModal();
    const b = e.target.closest('[data-role]');
    if (!b) return;
    const fromCalendar = cal.open;
    if (fromCalendar) cal.close();
    select(+b.dataset.role);
    if (fromCalendar) nav.children[active].focus();
  });
  nav.onkeydown = (e) => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    select((active + (e.key === 'ArrowRight' ? 1 : -1) + roles.length) % roles.length);
    nav.children[active].focus();
  };
  return async () => {
    const { initExperienceCanvas } = await import('./experience-canvas.js');
    scene = initExperienceCanvas(document.querySelector('#experience-canvas'), { onNodeClick: select });
    scene.focusNode(active, 0);
  };
}
