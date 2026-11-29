const emptyMessages = {
  projects: "We're getting started. Our first projects will appear here.",
  sources: "We're gathering public sources to share here.",
};

async function loadCatalog(name) {
  const response = await fetch(new URL(`../data/${name}.json`, import.meta.url));
  if (!response.ok) throw new Error(`Could not load ${name}`);
  const entries = await response.json();
  if (!Array.isArray(entries)) throw new Error(`Invalid ${name} catalog`);
  return entries;
}

function element(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

function renderCatalog(name, entries, sources) {
  const list = document.querySelector(`#${name}-list`);
  const status = document.querySelector(`#${name}-status`);

  for (const entry of entries) {
    const url = new URL(entry.url);
    if (url.protocol !== 'https:') throw new Error('Catalog links must use HTTPS');

    const item = document.createElement('li');
    item.id = `${name}-${entry.id}`;
    const heading = document.createElement('h3');
    const link = element('a', entry.name);
    link.href = url.href;
    heading.append(link);
    item.append(heading, element('p', entry.description));

    if (entry.topics?.length) {
      item.append(element('p', entry.topics.join(' / '), 'topics'));
    }

    const related = (entry.sourceIds ?? [])
      .map((id) => sources.find((source) => source.id === id))
      .filter(Boolean);
    if (related.length) {
      const references = element('p', 'Related data: ', 'related-sources');
      related.forEach((source, index) => {
        if (index) references.append(', ');
        const reference = element('a', source.name);
        reference.href = `#sources-${encodeURIComponent(source.id)}`;
        references.append(reference);
      });
      item.append(references);
    }

    list.append(item);
  }

  status.textContent = entries.length ? '' : emptyMessages[name];
  status.hidden = entries.length > 0;
}

const results = await Promise.allSettled([
  loadCatalog('projects'),
  loadCatalog('sources'),
]);
const sources = results[1].status === 'fulfilled' ? results[1].value : [];

['projects', 'sources'].forEach((name, index) => {
  try {
    const result = results[index];
    if (result.status === 'rejected') throw result.reason;
    renderCatalog(name, result.value, sources);
  } catch {
    document.querySelector(`#${name}-list`).replaceChildren();
    const status = document.querySelector(`#${name}-status`);
    status.hidden = false;
    status.textContent = `We couldn't load the ${name}. Please refresh the page or try again later.`;
  }
});
