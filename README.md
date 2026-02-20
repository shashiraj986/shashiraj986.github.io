# To‑Do List

A small, responsive single‑page To‑Do application built with **HTML**, **CSS**, and **JavaScript**. Tasks persist in the browser using `localStorage` and the app supports add/edit/delete, completion toggling, filters, and clearing completed tasks.

---

## Features ✅
- Add, edit (double‑click), and delete tasks
- Mark tasks complete / incomplete
- Filters: `All`, `Active`, `Completed`
- Clear completed tasks
- Persists tasks in `localStorage` (no backend)
- Responsive and accessible UI

---

## Quick start ▶️
1. Open `index.html` in your browser (double‑click), or run a simple dev server:

   - Live Server (VS Code): right‑click `index.html` → **Open with Live Server**
   - Python 3: `python -m http.server 5500`
   - Node (serve): `npx serve .`

2. Use the input to add tasks, double‑click to edit, and use the footer controls to filter or clear completed tasks.

---

## File structure 🔧
- `index.html` — markup and UI
- `styles.css` — styling and responsive layout
- `script.js` — application logic and `localStorage`

---

## Development notes 💡
- Tasks are stored under the key `todos_v1` in `localStorage`.
- To add features (dark mode, sync, categories), edit `script.js` and `styles.css`.

---

## Contributing
Feel free to open issues or submit PRs. Replace the author details below before publishing.

---

## License
MIT — feel free to reuse and modify.

---

Author: `shashiraj986` (update as needed)
