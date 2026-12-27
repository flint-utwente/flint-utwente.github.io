const pages = window.FLINT_CONTENT;
const keys = Object.keys(pages);
const home = document.querySelector('#overview');
const detail = document.querySelector('#detail');
const main = document.querySelector('main');
const nav = document.querySelector('#navigation');
const toggle = document.querySelector('.toggle');
const title = document.title;
const arrow = '<svg aria-hidden="true"><use href="#arrow"/></svg>';
const illustration = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;

document.querySelector('#links').innerHTML = keys.map(key => {
  const page = pages[key];
  return `<a href="#${key}">
      <div class="symbols-row">${illustration(page.icon)}${arrow}</div>
      <h2>${page.title}</h2><p>${page.summary}</p>
    </a>`;
}).join('');

function showPage() {
  const key = location.hash.slice(1);
  if (key === 'main') {
    main.focus();
    return;
  }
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
      <div class="heading">
        <div>
          <a class="back" href="#home">${arrow} Home</a>
          <h1>${page.title}<span>.</span></h1>
          <p class="lead">${page.lead}</p>
        </div>
        <div class="drawing">${illustration(page.icon)}<i></i><i></i><i></i><i></i></div>
      </div>
      ${page.sections.map(([heading, copy]) => `
        <section class="row"><h2>${heading}</h2>
          ${Array.isArray(copy)
            ? '<ul>' + copy.map(item => '<li>' + item + '</li>').join('') + '</ul>'
            : '<p>' + copy + '</p>'}
        </section>`).join('')}
      <a class="primary" href="#${next || 'home'}">${next ? pages[next].title : 'Back to home'} ${arrow}</a>`;
  }
  window.scrollTo(0,0);
}
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
  const link = event.target.closest('a');
  if (link && link.hash === location.hash) {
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
