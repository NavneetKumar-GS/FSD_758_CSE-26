# Assignment 2: Library Management System

**Question:** Design and develop an attractive Library Management System
using HTML, CSS, JavaScript, Node.js and Express.js. The system allows
users to manage book records through a web interface.

**Aim:** To understand the integration of frontend with backend and
implement CRUD operations using HTTP methods.

## Operations (all through the web page, not Postman)

| Method | Operation          |
|--------|--------------------|
| GET    | Display all books  |
| POST   | Add a new book     |
| PUT    | Update book details |
| DELETE | Delete a book      |

HTML & CSS create the interface (`public/index.html`, `public/style.css`),
and JavaScript (`public/script.js`) sends requests to the Express.js
backend (`index.js`) using `fetch()`.

## Run

```
npm install
node index.js
```

Then open http://localhost:3000/ in the browser. Add a book from the
form, use Edit to update it and Delete to remove it - the table updates
from the backend every time.
