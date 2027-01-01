# One Big Atlas

Courses from primary school to graduate topics, with a guide to what to learn
first. The atlas covers computer science and the math and physics behind it, and
it can grow to other fields.

The [homepage](./index.html) lists every course by area. Its search finds the
chapter that teaches a term, such as *gradient* or *PCA*.

Each course page has:

- the title, what the course is good for, and a **Learning map** button, which
  shows every course that leads to this one, from top to bottom
- the chapters; coming from the search, the chapter you land on is highlighted
- the courses to take first, what you can do by the end, where you will use it, some
  history, and a question to think about, with its answer

Selecting a chapter opens its slides, which have pictures and questions. So far,
Arithmetic has slides.

Select a course on the map to open its page. Drag, swipe, or use the arrow keys
to pan. Zoom with the buttons, the mouse wheel, or `+` and `-`.

## Changing courses

Read the [course rules](./rules.html) before adding or changing a course. All
courses are in [shared/courses.js](./shared/courses.js). A new course also needs
an icon in [shared/catalog.js](./shared/catalog.js), which lists the areas too.

## Adding slides

A course has chapters, and a chapter has slides. [chapter.html](./chapter.html)
shows the slides of every chapter. They are in `courses/<course>/`, in a file that
starts with the number of the chapter, such as
[courses/arithmetic/02-place-value.js](./courses/arithmetic/02-place-value.js). When
all chapters of a course have slides, add `slides: true` to it in
[shared/courses.js](./shared/courses.js). When you rename or move a chapter, rename
its file too.

The drawing helpers are in [shared/figures.js](./shared/figures.js). Parts of a
figure inside `reveal` appear one after another when the reader plays it.
