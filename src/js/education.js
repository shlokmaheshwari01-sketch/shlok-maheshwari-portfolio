import { profile as p } from './profile.js';
export function initEducation() {
  const block = (title, tag, body) =>
    `<div class="education-card"><div class="education-card__header"><h3 class="education-card__title">${title}</h3><span class="education-card__badge">${tag}</span></div><div class="edu-row">${body}</div></div>`;
  const item = (name, desc, meta) =>
    `<article><h4>${name}</h4><p>${desc}</p><small>${meta}</small></article>`;
  document.querySelector('#education-pillars').innerHTML =
    block(
      'Academic background',
      'Degree & coursework',
      item(p.school, p.degree, p.dates) +
        item('Selected electives', p.electives[0], p.electives.slice(1).join(' · ')),
    ) +
    block(
      'Achievements & participation',
      'Beyond coursework',
      p.achievements.map((a) => item(...a)).join(''),
    );
  document.querySelector('#education-skills').innerHTML =
    `<div class="skills-matrix"><div class="skills-matrix__title"><span class="section-tag">Core competencies & toolkit</span></div><div class="skills-matrix__groups">${Object.entries(
      p.skills,
    )
      .map(
        ([group, skills]) =>
          `<div class="skills-group"><h3 class="skills-group__label">${group}</h3><div class="skills-group__items">${skills.map((s) => '<span class="skill-pill">' + s + '</span>').join('')}</div></div>`,
      )
      .join('')}</div></div>`;
}
