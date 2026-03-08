# Angular Todo Manager

A simple and clean **Todo Task Manager** built with Angular.\
This project demonstrates core Angular concepts such as components,
two‑way data binding, directives, event handling, and local storage
persistence.

------------------------------------------------------------------------

## Features

-   Add new tasks
-   Mark tasks as completed using checkboxes
-   Delete individual tasks
-   Clear all completed tasks
-   Task statistics (total and completed)
-   Tasks persist after page refresh using browser localStorage
-   Clean card-based UI

------------------------------------------------------------------------

## Technologies Used

-   Angular
-   TypeScript
-   HTML
-   CSS
-   Browser Local Storage

------------------------------------------------------------------------

## Project Structure

    src/
     ├── app/
     │    ├── todos/
     │    │    ├── todos.ts
     │    │    ├── todos.html
     │    │    ├── todos.css
     │
     │    ├── app.ts
     │    ├── app.html
     │    ├── app.css

------------------------------------------------------------------------

## How to Run the Project

### 1. Clone the Repository

``` bash
git clone https://github.com/your-username/angular-todo-app.git
```

### 2. Navigate to the Project Folder

``` bash
cd angular-todo-app
```

### 3. Install Dependencies

``` bash
npm install
```

### 4. Run the Application

``` bash
ng serve
```

Open your browser and go to:

    http://localhost:4200

------------------------------------------------------------------------

## How the Application Works

1.  Users can add tasks using the input field.
2.  Each task appears in a list with a checkbox and delete button.
3.  Checking the checkbox marks the task as completed.
4.  The application tracks:
    -   Total number of tasks
    -   Number of completed tasks
5.  All tasks are stored in the browser's **localStorage**, so they
    remain even after refreshing the page.

------------------------------------------------------------------------

## Learning Outcomes

This project was built to practice:

-   Angular component architecture
-   Two-way data binding using `ngModel`
-   Structural directives like `ngFor`
-   Event binding
-   Client-side state persistence using localStorage

------------------------------------------------------------------------

## Future Improvements

Possible enhancements:

-   Edit existing tasks
-   Add task categories or priorities
-   Add due dates
-   Connect to a backend API
-   Add authentication

------------------------------------------------------------------------

## Author

Deepthi Chittajallu\
B.Tech Computer Science Engineering
