(() => {
  const search = document.querySelector('[data-post-search]');
  const indexElement = document.getElementById('post-search-index');
  if (!search || !indexElement) return;

  const input = search.querySelector('[data-post-search-input]');
  const searchForm = search.querySelector('[data-post-search-form]');
  const results = search.querySelector('[data-post-search-results]');
  const listing = document.querySelector('[data-post-listing], .taxonomy-list');
  const pagination = document.querySelector('[data-post-pagination]');
  let posts = [];

  function toSafeHref(rawUrl) {
    if (typeof rawUrl !== 'string') return '#';
    try {
      const parsed = new URL(rawUrl, window.location.origin);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.href;
      }
    } catch {
      return '#';
    }
    return '#';
  }

  try {
    posts = JSON.parse(indexElement.textContent || '[]');
  } catch {
    return;
  }

  function renderResults() {
    const query = input.value.trim().toLocaleLowerCase();
    results.replaceChildren();

    if (!query) {
      results.hidden = true;
      if (listing) listing.hidden = false;
      if (pagination) pagination.hidden = false;
      return;
    }

    const matches = posts.filter((post) => {
      const searchableText = [post.title, post.summary, post.content].join(' ').toLocaleLowerCase();
      return searchableText.includes(query);
    });

    if (listing) listing.hidden = true;
    if (pagination) pagination.hidden = true;
    results.hidden = false;

    const count = document.createElement('p');
    count.className = 'post-search-count';
    count.textContent = `${matches.length} ${matches.length === 1 ? results.dataset.labelOneResult : results.dataset.labelManyResults}`;
    results.appendChild(count);

    if (!matches.length) {
      const empty = document.createElement('p');
      empty.className = 'post-search-empty';
      empty.textContent = results.dataset.labelNoResults;
      results.appendChild(empty);
      return;
    }

    matches.forEach((post) => {
      const result = document.createElement('article');
      result.className = 'post-search-result';

      const title = document.createElement('h2');
      const link = document.createElement('a');
      link.href = toSafeHref(post.url);
      link.textContent = post.title;
      title.appendChild(link);
      result.appendChild(title);

      if (post.summary) {
        const summary = document.createElement('p');
        summary.textContent = post.summary;
        result.appendChild(summary);
      }

      results.appendChild(result);
    });
  }

  searchForm.addEventListener('submit', (event) => { event.preventDefault(); });
  input.addEventListener('input', renderResults);
})();
