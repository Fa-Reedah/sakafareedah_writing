// CV page: built from the same content files as the rest of the site.
const entry = (title, meta, text) => {
  const box = el('article');
  box.append(el('h3', '', title), el('span', 'cv-meta', meta), el('p', '', text));
  return box;
};
Promise.all(['site', 'about', 'experience', 'work', 'posts', 'letters'].map(load)).then(
  ([site, about, jobs, work, posts, letters]) => {
    document.querySelector('#cv-email').textContent = site.email;
    document.querySelector('#cv-phone').textContent = site.phone;
    const story = el('div');
    story.innerHTML = about.story || '';
    document.querySelector('#cv-profile').textContent = `${about.intro} ${story.textContent}`;
    document
      .querySelector('#cv-experience')
      .append(
        ...jobs.map((x) =>
          entry(`${x.role}, ${x.company}`, [x.dates, x.location].filter(Boolean).join(' · '), x.description),
        ),
      );
    const pieces = [...posts, ...letters];
    document.querySelector('#cv-work').append(
      ...work.map((w) => {
        const count = pieces.filter((x) => x.series === w.slug).length;
        const meta = [w.tag || w.discipline, count && `${count} pieces`].filter(Boolean).join(' · ');
        return entry(w.title, meta, w.summary);
      }),
    );
    document
      .querySelector('#cv-writing')
      .append(...posts.filter((x) => !x.series).map((x) => el('li', '', x.title)));
    document.body.dataset.ready = 'true';
  },
);
