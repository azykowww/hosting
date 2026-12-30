const root = document.documentElement;
const bar = document.querySelector('.bar');
const nameWords = [...document.querySelectorAll('h1 span')];
const brandWords = [...document.querySelectorAll('.brand span')];
const links = [...bar.querySelectorAll('#sections a')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const toggle = bar.querySelector('.burger');
const narrow = matchMedia('(max-width:760px)');
function showSections(open) {
  bar.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', event => {
  const opening = !bar.classList.contains('open');
  showSections(opening);
  if (opening && !event.detail) links[0].focus({preventScroll:true});
});
bar.addEventListener('click', e => {
  if (e.target.closest('a, .cv')) showSections(false);
});
document.addEventListener('pointerdown', e => {
  if (!bar.contains(e.target)) showSections(false);
});
document.addEventListener('focusin', e => {
  if (!bar.contains(e.target)) showSections(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && bar.classList.contains('open')) {
    showSections(false);
    toggle.focus({preventScroll:true});
  }
});
narrow.addEventListener('change', () => showSections(false));
let distance, words, sections, frame, stacked;
root.classList.add('js');

function measure() {
  // Read the natural positions only when layout changes.
  brandWords.forEach(el => el.style.transform = '');
  words = nameWords.map((el, i) => {
    const from = el.getBoundingClientRect();
    const to = brandWords[i].getBoundingClientRect();
    return { x: from.left - to.left, y: from.top + scrollY - to.top, scale: from.width / to.width };
  });
  stacked = words[1].y > words[0].y + 10;
  distance = Math.min(196, (document.querySelector('.role').getBoundingClientRect().top + scrollY) * .55);
  sections = links.map(a => document.querySelector(a.hash).getBoundingClientRect().top + scrollY - bar.offsetHeight - 36);
  render();
  root.classList.add('morph');
}
const clamp = x => Math.max(0, Math.min(1, x));
function render() {
  frame = 0;
  let p = clamp(scrollY / distance);
  if (reduced.matches) p = p < .65 ? 0 : 1;
  const left = (1 - p) ** 2;
  for (const [i, w] of words.entries()) {
    const second = stacked && i === 1;
    const arc = second ? w.scale * 24 * Math.sin(p * Math.PI) * clamp((.86 - p) / .32) : 0;
    const y = reduced.matches && !p ? w.y - scrollY : w.y * (second ? (1 - p) ** 1.2 : left);
    brandWords[i].style.transform = 'translate(' + (w.x * left + arc) + 'px,' + y + 'px) scale(' + (1 + (w.scale - 1) * left) + ')';
  }
  bar.style.setProperty('--glass', clamp((p - .23) / .64));
  bar.style.setProperty('--menu', clamp((p - .82) / .18));
  bar.inert = p < .88;
  if (bar.inert && bar.classList.contains("open")) showSections(false);
  let current = sections.findLastIndex(y => scrollY >= y);
  if (scrollY + innerHeight >= root.scrollHeight - 3) current = links.length - 1;
  links.forEach((link, i) => {
    if (i === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(render);
}
window.addEventListener('scroll', schedule, {passive:true});
window.addEventListener('resize', measure);
window.addEventListener('pageshow', measure);
reduced.addEventListener('change', schedule);
document.fonts.ready.then(measure);
document.querySelectorAll('.cv').forEach(button => button.addEventListener('click', () => window.print()));
measure();
