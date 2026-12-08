/* Historic bookmarks and the two public language editions of the catalogue. */
const SocialpatRoutes = (() => {
  const sections = {
    es: {inicio:'', grupo:'grupo', equipo:'equipo', proyectos:'proyectos', publicaciones:'publicaciones', blog:'blog', contacto:'contacto', fuentes:'fuentes'},
    en: {inicio:'', grupo:'about', equipo:'team', proyectos:'projects', publicaciones:'publications', blog:'blog', contacto:'contact', fuentes:'credits'}
  };
  function path(route, language = document.documentElement.lang) {
    const [section, id] = route.split('/');
    const base = language === 'en' ? '/en/' : '/';
    if (section === 'edicion') return '/catalogo.html?lang=' + language + '#edicion';
    if (!Object.hasOwn(sections[language], section)) return null;
    const directory = sections[language][section];
    const url = base + (directory ? directory + '/' : '');
    if (!id) return url;
    if (!/^[\w-]+$/.test(id)) return null;
    if (section === 'blog') return url + '?proyecto=' + encodeURIComponent(id);
    return ['proyectos','equipo'].includes(section) ? url + encodeURIComponent(id) + '/' : null;
  }
  function followBookmark() {
    const page = document.documentElement;
    const query = new URLSearchParams(location.search);
    const requested = query.get('lang');
    const language = ['es','en'].includes(requested) ? requested : page.lang;
    const hash = location.hash.slice(1);
    const legacy = /^(inicio|equipo|grupo|proyectos|publicaciones|contacto|fuentes|blog|edicion)(\/[\w-]+)?$/.test(hash);
    if (!legacy && !requested) return;
    let target = path(legacy ? hash : page.dataset.route, language);
    if (!target) return;
    if (!legacy && hash) target += '#' + hash;
    if (target !== location.pathname + location.search + location.hash) location.replace(target);
  }
  window.addEventListener('hashchange', followBookmark);
  return {path, followBookmark};
})();
SocialpatRoutes.followBookmark();
document.addEventListener('DOMContentLoaded', () => {
  const menu = document.getElementById('menu');
  menu.addEventListener('click', () => {
    const open = document.getElementById('primary').classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  const filter = document.getElementById('blog-project');
  if (!filter) return;
  const empty = document.getElementById('blog-empty');
  const posts = [...document.querySelectorAll('article[data-project]')];
  function apply() {
    const wanted = new URLSearchParams(location.search).get('proyecto') || '';
    filter.value = [...filter.options].some(o => o.value === wanted) ? wanted : '';
    posts.forEach(post => {post.hidden = Boolean(filter.value) && post.dataset.project !== filter.value;});
    empty.hidden = posts.some(p => !p.hidden);
    const alternate = document.querySelector('.lang');
    const url = new URL(alternate.href);
    if (filter.value) url.searchParams.set('proyecto',filter.value);
    else url.searchParams.delete('proyecto');
    alternate.href = url.href;
  }
  filter.addEventListener('change', () => {
    const url = new URL(location.href);
    if (filter.value) url.searchParams.set('proyecto', filter.value);
    else url.searchParams.delete('proyecto');
    history.pushState(null, '', url);
    apply();
  });
  window.addEventListener('popstate', apply);
  apply();
});
