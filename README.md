# Immersive Reader

## Project Overview

Immersive Reader is a web-based accessibility application designed to improve readability and focus for users reading digital content. The application allows readers to customize font size, line spacing, and color themes while also providing a read-aloud feature using the browser's built-in Speech Synthesis API.

This project was developed as a capstone project demonstrating HTML, CSS, and JavaScript integration while emphasizing usability and accessibility.

---

## Purpose

The purpose of this project is to provide users with a customizable reading environment that supports different reading preferences and accessibility needs.

---

## Intended Users

- Students
- Educators
- General readers
- Individuals who benefit from accessibility-focused reading tools

---

## Features

### Core Features

✅ Adjustable Font Size

✅ Adjustable Line Spacing

✅ Light Mode and Dark Mode

✅ Read-Aloud Functionality

✅ Stop Reading Functionality

✅ Saved Preferences Using localStorage

✅ Responsive Design for Mobile and Desktop Screens

✅ User Feedback Messages

---

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Web Speech API
- Local Storage API

---

## Screenshots

### Home Screen

*A potentially unsafe link has been removed*

The main reader interface displays reading controls and content.

---

### Dark Mode

*A potentially unsafe link has been removed*

Dark mode provides an alternative viewing experience with reduced eye strain.

---

### Customized Reader Settings

*A potentially unsafe link has been removed*

Users can adjust font size and line spacing to fit their reading preferences.

---

### Read-Aloud Feature

*A potentially unsafe link has been removed*

The browser can read text aloud using the Speech Synthesis API.

---

## How to Run the Project

1. Download or clone the repository.
2. Open the project folder.
3. Open `index.html` in any modern web browser.
4. Use the controls to customize the reading experience.

No installation or external dependencies are required.

---

## Project Structure

```text
immersive-reader/
│
├── index.html
├── styles.css
├── script.js
├── README.md
│
└── assets/
    └── screenshots/
        ├── home-screen.png
        ├── dark-mode.png
        ├── custom-settings.png
        └── read-aloud.png
```

---

## Testing

The following functionality was tested:

- Application loads successfully
- Font size updates correctly
- Line spacing updates correctly
- Dark mode toggles correctly
- Read-aloud feature starts successfully
- Stop button ends speech playback
- User preferences save after page refresh
- Responsive layout works on smaller screens

---

## Challenges and Solutions

One challenge was maintaining user preferences between sessions. This was solved by using the browser's localStorage feature to save and load settings automatically.

Another challenge was implementing text-to-speech functionality. The Web Speech API provided a built-in solution that required no additional libraries.

---

## Week 16 Reflection

The most important Week 16 build decision was focusing on the core reading customization features before adding extra functionality. Completing font size adjustment, line spacing controls, dark mode, and read-aloud support ensured that the primary user path worked as intended. Evidence that the project was functioning correctly came from testing all controls and confirming that settings persisted through page refreshes using localStorage. AI assisted with JavaScript troubleshooting and accessibility recommendations, and all accepted suggestions were verified through manual browser testing.

---

## Future Improvements

- Text highlighting tools
- Reading progress tracking
- User-uploaded reading content
- Additional accessibility themes
- Bookmarking functionality

---

## Author

Ty Kobbervig

SWTC Web Development Capstone Project

2026

## Instructor Comments/Feedback

### Quality Work

- I am impressed that you independently integrated an interactive voice reader using the browser's Speech Synthesis API. This is a meaningful accessibility feature that directly supports your project's purpose.
- The reader settings, theme toggle, and saved preferences work together to create a customizable reading experience.
- Your README clearly describes the audience, project purpose, testing, and Week 16 build decisions.

### Suggested Improvements

- Handle invalid or corrupted saved preferences so the application can recover without an uncaught error.
- Consider adding the proposed Home and About/Help views if they remain part of the project scope.
- Use the documented filename `index.html` consistently; the submitted file is named `Index.html`.
