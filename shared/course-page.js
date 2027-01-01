// Fills course.html with the course named in the address, such as course.html?algebra.
function showCourse() {
  const name = Object.keys(courses).find(course => `?${slug(course)}` === location.search);
  const find = id => document.getElementById(id);

  function courseLinks(names) {
    return names.flatMap((other, index) => {
      const link = element('a', '', other);
      link.href = courseUrl(other);
      return index ? [', ', link] : [link];
    });
  }

  // The courses that build on this one, right after it or later on.
  function coursesAfter() {
    const buildOn = earlier => Object.keys(courses).filter(other => courses[other].prerequisites.includes(earlier));
    const next = buildOn(name);
    const all = new Set(next);
    for (const course of all) for (const other of buildOn(course)) all.add(other);
    return { next, later: Object.keys(courses).filter(other => all.has(other) && !next.includes(other)) };
  }

  if (name) {
    const course = courses[name];
    document.title = `${name} · One Big Atlas`;
    find('course-icon').append(courseIcon(name));
    find('course-name').textContent = name;
    find('course-useful').textContent = sentence(course.useful);
    find('course-question').textContent = course.question;
    find('course-answer').textContent = course.answer;
    find('course-prerequisites').append(
      ...course.prerequisites.length ? courseLinks(course.prerequisites) : ['No earlier course needed.']);
    find('course-outcome').textContent = sentence(course.outcome);
    find('course-history').textContent = sentence(course.history);

    const { next, later } = coursesAfter();
    find('courses-after').hidden = !next.length;
    find('courses-next').append(...courseLinks(next));
    find('courses-later').hidden = !later.length;
    find('courses-later').append(
      element('summary', '', `${later.length} more ${later.length === 1 ? 'course' : 'courses'} later on`),
      element('p', '', ...courseLinks(later)));

    if (course.slides) find('slides-missing').remove();
    find('chapter-list').append(...Object.entries(course.chapters).map(([title, terms], index) => {
      const number = element('span', 'chapter-number', element('span', 'visually-hidden', 'Chapter '), index + 1);
      const text = element('div', '', element('strong', '', title));
      // Only the chapter that a search leads to shows its terms, so new words don't scare anyone.
      if (terms && location.hash === `#chapter-${index + 1}`) text.append(element('p', 'chapter-terms', terms));
      let item = element('li', 'chapter', number, text);
      if (course.slides) {
        const link = element('a', 'chapter', number, text);
        link.href = chapterUrl(name, title);
        item = element('li', '', link);
      }
      item.id = `chapter-${index + 1}`;
      return item;
    }));

    find('course-missing').remove();
    find('course').hidden = false;
    setUpLearningMap(name);
  }
}
