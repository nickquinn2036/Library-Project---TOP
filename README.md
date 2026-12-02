# Library

A responsive personal library web application built for [The Odin Project](https://theodinproject.com) JavaScript curriculum, styled with a Patchouli Knowledge-inspired color palette.

## Features
- **Add & Remove Books:** Add new books via an accessible `<dialog>` modal form and remove individual cards linked via `data-id` attributes.
- **Read Status Toggle:** Switch books between *Read* and *Not Read Yet* using a shared `Book.prototype` method.
- **BCE Date Support:** Includes a dedicated BCE checkbox for ancient works alongside modern publication years.
- **Responsive Design:** Adapts fluidly across mobile, tablet, and desktop screens using CSS Grid, Flexbox, and relative units (`rem`, `clamp()`, `min()`).
- **XSS-Safe DOM Rendering:** Builds all DOM elements dynamically with `document.createElement()` and `.textContent` rather than `innerHTML`.

## Built With
- HTML5 (`<dialog>`, semantic layout, inline SVG)
- CSS3 (Custom Properties, CSS Grid, Flexbox, fluid sizing)
- Vanilla JavaScript (Object Constructors, Prototypes, `crypto.randomUUID()`, DOM Manipulation)

## Live Demo
- [View Live on GitHub Pages](https://nickquinn2036.github.io/Library-Project---TOP/)

## Acknowledgments
- Project specification by [The Odin Project](https://www.theodinproject.com/lessons/node-path-javascript-library)
