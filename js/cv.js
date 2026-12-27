// CV page: built from the same content files as the rest of the site.
// Full addresses, so the links still open the live site from the downloaded PDF.
const SITE = 'https://fa-reedah.github.io/sakafareedah_writing/';
const link = (text, type, slug) => {
  const a = el('a', '', text);
  a.href = `${SITE}post.html?type=${type}&id=${encodeURIComponent(slug)}`;
  return a;
};
const entry = (title, meta, text, slug) => {
  const box = el('article'),
    head = el('h3', '', slug ? '' : title);
  if (slug) head.append(link(title, 'work', slug));
  box.append(head, el('span', 'cv-meta', meta), el('p', '', text));
  return box;
};
Promise.all(['site', 'about', 'experience', 'work', 'posts', 'letters'].map(load)).then(
  ([site, about, jobs, work, posts, letters]) => {
    document.querySelector('#cv-email').textContent = site.email;
    document.querySelector('#cv-phone').textContent = site.phone;
    document.querySelector('#cv-profile').textContent = about.cv || about.intro;
    document
      .querySelector('#cv-experience')
      .append(
        ...jobs.map((x) =>
          entry(`${x.role}, ${x.company}`, [x.dates, x.location].filter(Boolean).join(' · '), x.description, x.work),
        ),
      );
    const pieces = [...posts, ...letters];
    document.querySelector('#cv-work').append(
      ...work.map((w) => {
        const count = pieces.filter((x) => x.series === w.slug).length;
        const meta = [w.tag || w.discipline, count && `${count} pieces`].filter(Boolean).join(' · ');
        return entry(w.title, meta, w.summary, w.slug);
      }),
    );
    document.querySelector('#cv-writing').append(
      ...posts
        .filter((x) => !x.series)
        .map((x) => {
          const item = el('li');
          item.append(link(x.title, 'posts', x.slug));
          return item;
        }),
    );
    document.body.dataset.ready = 'true';
  },
);
