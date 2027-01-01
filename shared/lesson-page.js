// Fills lesson.html with the chapter named in the address, such as lesson.html?arithmetic/place-value.
// Names and order come from courses.js. The slides are in lessons/, in a file named after the chapter.
const openLesson = (() => {
  const [courseInAddress, chapterInAddress] = location.search.slice(1).split('/');
  const name = Object.keys(courses).find(course => courses[course].lessons && courseSlug(course) === courseInAddress);
  const chapters = name ? Object.keys(courses[name].chapters) : [];
  return { name, chapters, index: chapters.findIndex(title => courseSlug(title) === chapterInAddress) };
})();

// Written into the page, so the browser waits for the slides before it draws anything.
if (openLesson.index >= 0) {
  const chapter = courseSlug(openLesson.chapters[openLesson.index]);
  document.write(`<script src="lessons/${courseSlug(openLesson.name)}/${chapter}.js"></script>`);
}

// Questions to think about, each with an answer that stays hidden until the reader asks for it.
const practice = questions => `<ol class="practice">${questions.map(([question, answer]) =>
  `<li>${question}<details><summary>Show the answer</summary><p>${answer}</p></details></li>`).join('')}</ol>`;

function showLesson() {
  if (typeof slides === 'undefined') return;
  const { name, chapters, index } = openLesson;
  const title = chapters[index];
  document.title = `${title} · ${name}`;

  const icon = courseIcon(name);
  icon.setAttribute('width', 32);
  icon.setAttribute('height', 32);
  $('lesson-course').replaceChildren(icon, name);
  $('lesson-course').href = courseUrl(name);
  $('lesson-title').textContent = `${index + 1} · ${title}`;
  $('lesson-title').hidden = false;
  $('all-chapters').textContent = 'All chapters';
  $('all-chapters').href = `${courseUrl(name)}#chapters`;

  if (index > 0) $('previous-chapter').href = `${lessonUrl(name, chapters[index - 1])}#last-slide`;
  if (index + 1 < chapters.length) {
    $('next-chapter').href = lessonUrl(name, chapters[index + 1]);
  } else {
    $('next-chapter').textContent = 'Finish course';
    $('next-chapter').href = courseUrl(name);
  }
  $('lesson-missing').remove();
  startChapter(slides);
}
