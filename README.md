# Computer Science Atlas

Courses in computer science and the math and physics behind it, with a guide
to what to learn first.

The [homepage](./index.html) lists every course. Each course page has a
description, a chapter list and a **Learning map** button. The map shows the
courses that lead to that one, from top to bottom. Select a course on the map to
open its page. Drag, swipe, or use the arrow keys to pan. Use the mouse wheel or
press `+` or `-` with the map focused to zoom.

## Changing courses

The [course plan](./docs/courses.md) links to one file per course, in
`docs/courses`. After changing those files, update the site with:

```powershell
pwsh docs/update-app.ps1
```

This writes `shared/courses.js`. A new course also needs an icon in
`shared/catalog.js`.
