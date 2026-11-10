# Kanban Board – Task Management Application

A simple and interactive Kanban Board built using **HTML, CSS, and Vanilla JavaScript**. It allows users to create tasks, organize them into different workflow stages, and move tasks between columns using drag-and-drop functionality.

##  Features

- **Task Creation:** Add new tasks with a title and description.
- **Three Workflow Stages:** Organize tasks into To Do, In Progress, and Completed.
- **Drag and Drop:** Move tasks between columns using the native JavaScript Drag and Drop API.
- **Task Counter:** Automatically updates the number of tasks in each column.
- **Local Storage:** Saves task information in the browser using Local Storage.
- **Interactive Modal:** Provides a modal interface for creating new tasks.
- **Visual Feedback:** Highlights the target column when dragging a task over it.

##  Technologies Used

- **HTML5** – Application structure and task input elements.
- **CSS3** – Layout, styling, modal design, and visual effects.
- **JavaScript (ES6)** – DOM manipulation, event handling, drag-and-drop functionality, and task management.
- **Browser Local Storage** – Client-side task data storage.

## 📂 Project Structure

```text
kanbanBoard/
│
├── index.html       # Application structure
├── style.css        # Styling and layout
├── script.js        # Application logic
└── README.md        # Project documentation
```

##  How It Works

### 1. Task Creation
Users can click the "Add New Task" button to open a modal. After entering a task title and description, JavaScript dynamically creates a task card and adds it to the To Do column.

### 2. Drag and Drop
The application uses the native HTML Drag and Drop API to move task cards between the three workflow columns.

The `dragEffect()` function handles drag events such as `dragenter`, `dragleave`, `dragover`, and `drop`.

### 3. Task Counting
The `counts()` function selects all task elements in each column and updates the displayed task count whenever tasks are added or moved.

### 4. Data Storage
Task information is collected from the DOM, converted into JavaScript objects, and stored as JSON in browser Local Storage using `localStorage.setItem()`.

**Note:** Saving is implemented, but restoring task cards from Local Storage after a page refresh is not yet fully implemented.


##  Concepts Practiced

This project helped me understand and practice:

- DOM manipulation and dynamic HTML element creation.
- JavaScript event listeners and event handling.
- Native HTML Drag and Drop API.
- Working with JavaScript objects and arrays.
- Array methods such as `map()` and `forEach()`.
- JSON data conversion using `JSON.stringify()` and `JSON.parse()`.
- Browser Local Storage.
- CSS classes and dynamic UI updates.
- Implement complete task restoration after page refresh.


If you find this project useful, feel free to explore the repository and share your feedback.
