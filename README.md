# Interactive To-Do List with LocalStorage

A responsive task manager built with HTML, CSS and vanilla JavaScript. Add tasks, mark them complete, delete them, filter the list, and keep your tasks saved after reloading the page.

## Features

- Add tasks using the Add button or Enter key.
- Mark tasks complete and switch them back to active.
- Delete individual tasks.
- Filter tasks by All, Active and Done.
- Clear all completed tasks.
- Display the remaining-task count and total task count.
- Save and load tasks using browser `localStorage`.
- Handle invalid or corrupted saved data without breaking the page.
- Render user-entered task text safely with `textContent`.
- Responsive layout for desktop and mobile.

## Technologies

- HTML5
- CSS3
- JavaScript (DOM manipulation and event listeners)
- Browser LocalStorage

## Project structure

```text
interactive-todo-list/
├── index.html
├── style.css
├── app.js
└── README.md
```

## Run in Visual Studio Code

1. Extract the ZIP file.
2. Open the `interactive-todo-list` folder in Visual Studio Code.
3. Install the **Live Server** extension if it is not already installed.
4. Open `index.html`.
5. Right-click and choose **Open with Live Server**.
6. Add a task and reload the browser to confirm that it remains saved.

You can also open `index.html` directly in a browser; no Node.js or build command is required.

## How data is saved

The app keeps the current tasks in one JavaScript array. Each task is an object with an `id`, `text`, and `done` property. Whenever a task changes, `saveTasks()` converts the array to JSON using `JSON.stringify()` and stores it under the `taskflow_tasks` key in `localStorage`. When the page starts, `loadTasks()` reads that value and uses `JSON.parse()` inside a `try/catch` block. The page is then rebuilt from the array by `renderTasks()`.

## Test checklist

- [ ] Add a task with the Add button.
- [ ] Add a task by pressing Enter.
- [ ] Try to add an empty task.
- [ ] Mark a task complete and undo it.
- [ ] Delete a task.
- [ ] Test All, Active and Done filters.
- [ ] Clear completed tasks.
- [ ] Reload the page and check that tasks remain.
- [ ] Check the remaining-task count.
- [ ] Test in a private browser window to confirm a new visitor sees an empty list.

## Author

**Tejassree R R**

- GitHub: https://github.com/Tejassreee
- LinkedIn: https://www.linkedin.com/in/tej-sree-427900459/
- Email: tejsree2004@gmail.com
