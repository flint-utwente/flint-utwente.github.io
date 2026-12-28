const pages = window.FLINT_CONTENT;
const keys = Object.keys(pages);
const home = document.querySelector('#overview');
const detail = document.querySelector('#detail');
const main = document.querySelector('main');
const nav = document.querySelector('#navigation');
const toggle = document.querySelector('.toggle');
const title = document.title;
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
const number = n => String(n).padStart(2, '0');

document.querySelector('#links').innerHTML = keys.map((key,i) => {
  const page = pages[key];
  return `<a href="#${key}">
    <div class="wrap entry" style="--order:${i}">
      <span class="label" aria-hidden="true">${number(i+1)}</span>
      <h3>${page.title}</h3><p>${page.summary}</p>${arrow}
    </div>
  </a>`;
}).join('');

function showPage() {
  const key = location.hash.slice(1);
  const index = keys.indexOf(key);
  const isHome = index < 0;
  home.hidden = !isHome;
  detail.hidden = isHome;
  for (const link of nav.querySelectorAll('a')) {
    if (link.hash === (isHome ? '#home' : location.hash)) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  }
  document.title = isHome ? title : pages[key].title + ' — FLINT';
  if (!isHome) {
    const page = pages[key];
    const next = keys[index + 1];
    detail.innerHTML = `
      <div class="crumbs">
        <a class="back" href="#home">${arrow} Home</a>
        <span class="label">${number(index+1)} / ${number(keys.length)}</span>
      </div>
      <div class="heading">
        <h1>${page.title}.</h1><p>${page.lead}</p>
      </div>
      <div class="${key === 'research' ? 'process' : 'rows'}">
        ${page.sections.map(([heading, copy],i) => `
          <section class="row"><span aria-hidden="true" class="label">${number(i+1)}</span><h2>${heading}</h2>
            ${Array.isArray(copy)
              ? '<ul>' + copy.map(item => '<li>' + item + '</li>').join('') + '</ul>'
              : '<p>' + copy + '</p>'}
          </section>`).join('')}
      </div>
      ${key === 'about' ? '<blockquote>“Every fire starts with a spark.”</blockquote>' : ''}
      <div class="next"><a class="primary" href="#${next || 'home'}">${next ? pages[next].title : 'Back to home'} ${arrow}</a></div>`;
  }
  window.scrollTo(0,0);
}

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.firstChild.textContent = open ? 'Close' : 'Menu';
  nav.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
  const link = event.target.closest('a');
  if (link && link.hash === location.hash) {
    event.preventDefault();
    window.scrollTo(0,0);
    main.focus({preventScroll:true});
  }
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
window.addEventListener('hashchange', () => {
  setMenu(false);
  showPage();
  main.focus({preventScroll:true});
});
showPage();

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveal = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('visible');
      reveal.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.entry, .callout h2').forEach(el => reveal.observe(el));
}

const masthead = document.querySelector('header');
const updateHeader = () => masthead.classList.toggle('scrolled', window.scrollY > 0);
window.addEventListener('scroll', updateHeader, {passive: true});
updateHeader();
