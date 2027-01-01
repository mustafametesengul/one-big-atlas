// Fills chapter.html with the chapter named in the address, such as chapter.html?arithmetic/place-value.
// Names and order come from courses.js. The slides are in courses/, in a file named after the number and name of the chapter.
const currentChapter = (() => {
  const [courseInAddress, chapterInAddress] = location.search.slice(1).split('/');
  const name = Object.keys(courses).find(course => courses[course].slides && slug(course) === courseInAddress);
  const chapters = name ? Object.keys(courses[name].chapters) : [];
  return { name, chapters, index: chapters.findIndex(title => slug(title) === chapterInAddress) };
})();

// Written into the page, so the browser waits for the slides before it draws anything.
if (currentChapter.index >= 0) {
  const { name, chapters, index } = currentChapter;
  const number = String(index + 1).padStart(2, '0');
  document.write(`<script src="courses/${slug(name)}/${number}-${slug(chapters[index])}.js"></script>`);
}

// Questions to think about, each with an answer that stays hidden until the reader asks for it.
const practice = questions => `<ol class="practice">${questions.map(([question, answer]) =>
  `<li>${question}<details><summary>Show the answer</summary><p>${answer}</p></details></li>`).join('')}</ol>`;

function showChapter() {
  if (typeof slides === 'undefined') return;
  const { name, chapters, index } = currentChapter;
  const title = chapters[index];
  document.title = `${title} · ${name}`;

  const icon = courseIcon(name);
  icon.setAttribute('width', 32);
  icon.setAttribute('height', 32);
  $('course-link').replaceChildren(icon, name);
  $('course-link').href = courseUrl(name);
  $('chapter-title').textContent = `${index + 1} · ${title}`;
  $('chapter-title').hidden = false;
  $('all-chapters').textContent = 'All chapters';
  $('all-chapters').href = courseUrl(name);

  if (index > 0) $('previous-chapter').href = `${chapterUrl(name, chapters[index - 1])}#last-slide`;
  if (index + 1 < chapters.length) {
    $('next-chapter').href = chapterUrl(name, chapters[index + 1]);
  } else {
    $('next-chapter').textContent = 'Finish course';
    $('next-chapter').href = courseUrl(name);
  }
  $('chapter-missing').remove();
  showSlides(slides);
}
