# One Big Atlas

Courses from primary school to graduate topics, with a guide to what to learn
first. The atlas covers computer science and the math and physics behind it, and
it can grow to other fields.

The [homepage](./index.html) lists every course by area. Its search finds the
chapter that teaches a term, such as *gradient* or *PCA*.

Each course page has:

- a **Learning map** button, which shows the courses that lead to this one, from
  top to bottom
- a question to think about, with its answer
- the courses to take first and the ones that build on it later
- a chapter list; coming from the search, the chapter you land on is highlighted

Selecting a chapter opens its lesson, a set of slides with pictures and questions.
So far, Arithmetic has lessons.

Select a course on the map to open its page. Drag, swipe, or use the arrow keys
to pan. Zoom with the buttons, the mouse wheel, or `+` and `-`.

## Changing courses

Read the [course rules](./rules.html) before adding or changing a course. All
courses are in [shared/courses.js](./shared/courses.js). A new course also needs
an icon in [shared/catalog.js](./shared/catalog.js), which lists the areas too.

## Adding lessons

[lesson.html](./lesson.html) shows the slides of every chapter. They are in
`lessons/<course>/<chapter>.js`, named after the course and the chapter, such as
[lessons/arithmetic/place-value.js](./lessons/arithmetic/place-value.js). When all
chapters of a course have slides, add `lessons: true` to it in
[shared/courses.js](./shared/courses.js). Renaming a chapter means renaming its file.

The drawing helpers are in [shared/figures.js](./shared/figures.js). Parts of a
figure inside `reveal` appear one after another when the reader plays it.
