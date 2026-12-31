// Fills course.html with the course named in the address, such as course.html?algebra.
function showCourse() {
  const name = Object.keys(courses).find(course => `?${courseSlug(course)}` === location.search);
  const find = id => document.getElementById(id);

  if (name) {
    const course = courses[name];
    document.title = `${name} · Course chapters`;
    find('course').append(courseIcon(name));
    find('course-name').textContent = name;
    find('course-useful').textContent = sentence(course.useful);
    find('course-outcome').textContent = sentence(course.outcome);
    find('course-history').textContent = sentence(course.history);

    const links = course.prerequisites.map(prerequisite => {
      const link = element('a', '', prerequisite);
      link.href = courseUrl(prerequisite);
      return link;
    });
    find('course-prerequisites').append(
      ...links.length ? links.flatMap((link, index) => (index ? [', ', link] : [link])) : ['No earlier course needed.']);

    find('chapter-list').append(...course.chapters.map((chapter, index) => {
      const number = element('span', 'chapter-number', element('span', 'visually-hidden', 'Chapter '), index + 1);
      return element('li', 'chapter', number, element('strong', '', chapter));
    }));

    find('course-missing').remove();
    find('course').hidden = find('chapters').hidden = false;
    setUpLearningMap(name);
  }
}
