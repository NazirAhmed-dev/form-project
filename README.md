# Responsive Registration Form

A beginner-friendly front-end project built to practise HTML form elements, semantic markup, and responsive CSS.

## Project overview

The main page is a registration-form interface. It brings several common browser form controls together in one layout so learners can see how labels, inputs, fieldsets, and buttons work.

## Features

- Responsive two-column layout that becomes a single column on smaller screens
- Text, email, password, URL, file, date/time, and colour inputs
- Radio buttons and checkboxes grouped with fieldsets and legends
- Country selection dropdown
- Native browser validation for required fields, email format, and password length
- Submit and reset controls

## Technologies

- HTML5
- CSS3

## Run the project

1. Clone or download this repository.
2. Keep `form.html` and `styles.css` in the same folder.
3. Open `form.html` in a modern web browser.

No package installation or build step is needed.

## Project structure

```text
form-project/
├── form.html        # Main responsive registration-form demo
├── styles.css       # Styles for the main form page
├── website.html     # Earlier navigation/content layout exercise
├── index.html.html  # Earlier form-controls learning exercise
├── README.md
└── LICENSE
```

## Understanding the code

- **HTML structure:** `main`, `section`, `form`, `label`, `fieldset`, and `legend` organise the page and its controls.
- **Input types:** each input type gives the browser a suitable control and, where applicable, built-in validation.
- **CSS Grid:** the form uses a two-column grid on wider screens and switches to one column on smaller screens.
- **Demo JavaScript:** prevents a real submission and displays an accessible message; it does not transmit or save entered data.
- **Responsive design:** the viewport meta tag and media query help the layout fit mobile screens.
- **Accessibility:** labels describe their controls, fieldsets group related choices, and focus styles help keyboard users see the active control.

## Important scope and privacy note

This is a front-end learning demonstration, not a production registration system. It has no backend, database, authentication, or secure form-processing service. Do not enter real passwords or personal information. The form does not save submissions.

## Older practice files

`website.html` and `index.html.html` are retained as earlier learning exercises. They are not the main polished demo and may contain simpler or outdated markup. They are kept to preserve the learning history rather than presented as production-ready pages.

## Possible next improvements

- Add a small JavaScript demo that explains validation errors accessibly.
- Connect a backend only when secure server-side processing is implemented.
- Add browser and accessibility testing.
- Add a genuine screenshot after checking the page in desktop and mobile browsers.

---

Created by **Nazir Ahmed** while learning front-end web development.
