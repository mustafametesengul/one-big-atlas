// Fills index.html with every course, by area, and searches them.
function showCourses() {
  const find = id => document.getElementById(id);
  const input = find('search');
  const summary = find('search-summary');
  const results = find('search-results');
  const areas = find('course-areas');
  const mostResults = 50;

  // A course comes after the ones it needs.
  const steps = new Map();
  function stepsBefore(name) {
    if (!steps.has(name)) {
      steps.set(name, Math.max(0, ...courses[name].prerequisites.map(earlier => stepsBefore(earlier) + 1)));
    }
    return steps.get(name);
  }

  function courseCard(name) {
    const course = courses[name];
    const link = element('a', '',
      element('span', 'course-cover', courseIcon(name)),
      element('span', 'course-info',
        element('strong', '', name),
        element('span', 'chapter-description', sentence(course.useful)),
        element('small', '', `${Object.keys(course.chapters).length} chapters`)));
    link.href = courseUrl(name);
    return element('li', '', link);
  }

  for (const area of courseAreas) {
    const names = Object.keys(courses).filter(name => courses[name].area === area)
      .sort((a, b) => stepsBefore(a) - stepsBefore(b));
    const title = element('h3', '', area);
    title.id = courseSlug(area);
    const list = element('ol', 'course-grid', ...names.map(courseCard));
    list.setAttribute('role', 'list');
    list.setAttribute('aria-labelledby', title.id);
    const link = element('a', '', area);
    link.href = `#${title.id}`;
    areas.querySelector('nav').append(link);
    areas.append(title, list);
  }

  // Ignore case, accents and punctuation, so "schrodinger" finds "Schrödinger" and "big o" finds "big-O".
  const simplify = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/[’']/g, '').replace(/[^\p{L}\p{N}+#]+/gu, ' ').trim();

  // Terms may have another name in brackets, such as "hash table (hash map)", which counts as the same.
  // Terms that say which meaning they have, such as "vertex of a graph", are also found as just "vertex".
  function namesOf({ text, title }) {
    const names = text.split(/[()]/);
    return title && text !== title ? [...names, text.replace(/ (in|of|on|to) (a|an|the) .*/, '')] : names;
  }

  // Everything that can be found: courses, chapters and the terms they teach.
  const entries = Object.entries(courses).flatMap(([name, course]) => [
    { text: name, name },
    ...Object.entries(course.chapters).flatMap(([title, terms], index) => {
      const chapter = { name, title, number: index + 1 };
      return [{ text: title, all: ` ${simplify(`${title} ${terms}`)} `, ...chapter }, ...splitTerms(terms).map(text => ({ text, ...chapter }))];
    }),
  ]).map(entry => ({ ...entry, names: namesOf(entry).map(simplify).filter(Boolean) }));

  const hasWords = (words, query) => query.split(' ').every(word => words.includes(` ${word}`));

  // Lower is better: the same text, its initials, its first words, any of its words, then beginnings of words.
  function rankName(name, query) {
    const words = ` ${name} `;
    if (name === query || name === `${query}s` || name.replaceAll(' ', '') === query.replaceAll(' ', '')) return 0;
    if (query.length > 1 && name.split(' ').map(word => word[0]).join('') === query) return 1;
    if (words.startsWith(` ${query} `)) return 2;
    if (words.includes(` ${query} `)) return 3;
    if (words.startsWith(` ${query}`)) return 4;
    if (words.includes(` ${query}`)) return 5;
    return hasWords(words, query) ? 6 : Infinity;
  }

  // Last come chapters that have all the words, but in different terms.
  function rank({ names, all }, query) {
    const best = Math.min(...names.map(name => rankName(name, query)));
    return best === Infinity && all && hasWords(all, query) ? 7 : best;
  }

  function search(queries) {
    const found = entries.map(entry => ({ ...entry, rank: Math.min(...queries.map(query => rank(entry, query))) }))
      .filter(entry => entry.rank < Infinity)
      .sort((a, b) => a.rank - b.rank || Boolean(a.title) - Boolean(b.title)
        || stepsBefore(a.name) - stepsBefore(b.name));
    // A term and its chapter's title often match together, and one result is enough.
    const seen = new Set();
    return found.filter(({ name, number }) => {
      const place = `${name} ${number}`;
      return !seen.has(place) && seen.add(place);
    });
  }

  function resultItem({ text, name, title, number }) {
    const place = !title ? 'Course' : text === title ? `${name}, chapter ${number}` : `${name}, chapter ${number}: ${title}`;
    const link = element('a', '',
      element('span', 'chapter-number', courseIcon(name)),
      element('strong', '', text),
      element('span', 'chapter-description', place));
    link.href = courseUrl(name) + (title ? `#chapter-${number}` : '');
    return element('li', '', link);
  }

  function showResults() {
    const text = input.value.trim();
    const query = simplify(text);
    let found = [];
    let message = '';
    if (query) {
      // A plural also finds the singular.
      const exact = search(query.length > 3 && query.endsWith('s') ? [query, query.slice(0, -1)] : [query]);
      // Without its ending, "containerization" still finds "container".
      found = exact.length ? exact : search([query.split(' ').map(word => word.slice(0, 6)).join(' ')]);
      message = found.length > mostResults ? `Showing the first ${mostResults} of ${found.length} results.`
        : found.length ? `${found.length} ${found.length === 1 ? 'result' : 'results'}`
        : 'Try another spelling or a shorter word.';
      if (!exact.length) message = `Nothing found for “${text}”. ${found.length ? 'These are similar.' : message}`;
    } else if (text) {
      message = `Nothing found for “${text}”. Try a word.`;
    }
    areas.hidden = Boolean(text);
    results.hidden = !found.length;
    results.replaceChildren(...found.slice(0, mostResults).map(resultItem));
    summary.textContent = message;
  }

  // The address keeps the search, so it's still there after a refresh or on the way back from a course.
  input.value = new URLSearchParams(location.search).get('search') ?? '';
  showResults();
  input.addEventListener('input', () => {
    showResults();
    const query = input.value.trim();
    history.replaceState(null, '', query ? `?search=${encodeURIComponent(query)}` : location.pathname);
  });
}
