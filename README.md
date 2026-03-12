# Explain My Error

**Explain My Error** is a web app that instantly helps programmers understand errors in multiple languages (Python, Java, C/C++, JavaScript) and provides causes, examples, and fixes.

---

## Features

- Detects over 90 common programming errors.
- Supports Python, Java, C/C++, and JavaScript.
- Shows example code, common causes, and suggested fixes.
- Search functionality for specific errors.
- Tracks recently searched errors.
- Dark mode toggle for comfortable reading.

---

## Usage

1. Open `index.html` in a browser via live server view.
2. Paste your error message in the **"Paste Error Message"** box.
3. Click **Detect Error** to see causes, examples, and fixes.
4. Use the search bar to find errors manually.
5. Recent errors are stored locally for quick access.

---

## File Structure

```
error-explainer/
├─ index.html
├─ style.css
├─ script.js
├─ errors.json
└─ README.md
```

---

## How It Works

- Errors are stored in `errors.json`.
- `script.js` loads this data and matches input errors based on keywords and patterns.
- Matching errors display explanations, examples, causes, and fixes.
- Recent errors are saved using `localStorage` in the browser.

---

