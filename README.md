# FSD Task Manager

A simple frontend-only task manager app.

## Project Structure

- `public/index.html`: Main HTML page
- `public/styles.css`: Basic styles
- `public/app.js`: Task logic (add, delete, complete)

## Run Locally

You can open `public/index.html` directly in your browser.

Alternatively, serve the `public/` folder with a simple server:

```powershell
Push-Location "C:\Bharath\Education\SEM #7\Full Stack Development\FSD-Lab\EXP11\public"
python -m http.server 5500
# Then visit http://localhost:5500
```

## Features

- Add tasks with title and description
- Mark tasks as complete/incomplete
- Delete tasks
- Persists to localStorage (browser)

## Repository

GitHub: https://github.com/BharatHBaddi0078/FSD-TaskManager
