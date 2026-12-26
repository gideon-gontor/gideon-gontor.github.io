/** Wires the search box and topic menu on the Articles page to the list below them. */
export function filterPosts(): void {
  const search = document.querySelector<HTMLInputElement>('#search');
  const topic = document.querySelector<HTMLSelectElement>('#topic-filter');
  const results = document.querySelector<HTMLElement>('#results');
  const empty = document.querySelector<HTMLElement>('#empty');
  if (!search || !topic || !results || !empty) return;
  const rows = [...document.querySelectorAll<HTMLElement>('[data-post]')];

  const apply = (): void => {
    const words = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const row of rows) {
      const matches = words.every((w) => row.dataset.search?.includes(w)) && (!topic.value || row.dataset.topic === topic.value);
      row.hidden = !matches;
      if (matches) shown += 1;
    }
    results.textContent = `${shown} article${shown === 1 ? '' : 's'}`;
    empty.hidden = shown > 0;
  };
  search.addEventListener('input', apply);
  topic.addEventListener('change', apply);
}
