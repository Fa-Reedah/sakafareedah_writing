// Messages are delivered to the site email by formsubmit.co (no server needed).
load('site').then((site) => {
  const form = document.querySelector('#talk');
  form.action = `https://formsubmit.co/${site.email}`;
  const next = el('input');
  next.type = 'hidden';
  next.name = '_next';
  next.value = `${location.origin}${location.pathname}?sent=1`;
  form.append(next);
});
if (new URLSearchParams(location.search).has('sent')) {
  document.querySelector('#sent').hidden = false;
  document.querySelector('#talk').hidden = true;
}
