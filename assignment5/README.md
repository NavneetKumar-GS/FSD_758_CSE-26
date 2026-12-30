# Student Records REST API with MongoDB

A complete persistent Student Record Management REST API built with
**Node.js**, **Express.js** and **MongoDB (Mongoose)**, with full CRUD
operations and a clean, production-ready project structure.

## Student Schema

| Field            | Type   | Rules                          |
|------------------|--------|--------------------------------|
| `name`           | String | Required                       |
| `email`          | String | Required, Unique               |
| `age`            | Number | Required, minimum 18           |
| `course`         | String | Required                       |
| `enrollmentDate` | Date   | Default: `Date.now`            |

## API Endpoints

| Method | Endpoint          | Description                              |
|--------|-------------------|------------------------------------------|
| POST   | `/students`       | Add a new student record (201 Created)   |
| GET    | `/students`       | Get all students (optional `?minAge=20`) |
| GET    | `/students/:id`   | Fetch a student by ID (404 if not found) |
| PUT    | `/students/:id`   | Update a student's age or details (`$set`) |
| DELETE | `/students/:id`   | Delete a student from the database       |

Invalid MongoDB ObjectIds return `400 Bad Request`, and duplicate email
insertions are prevented with a `400` error message.

## Project Structure

```
assignment5/
├── config/
│   └── db.js                    # MongoDB connection
├── models/
│   └── Student.js               # Mongoose student schema/model
├── routes/
│   └── studentRoutes.js         # /students routes
├── controllers/
│   └── studentController.js     # CRUD logic
├── .gitignore                   # Excludes node_modules, .env
├── .env                         # Local environment variables
├── .env.example                 # Sample environment variables
├── package.json
├── README.md
└── server.js                    # App entry point
```

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Make sure MongoDB is running locally, or create a free cluster on
   MongoDB Atlas. Set the connection string in `.env`
   (see `.env.example`):

   ```
   MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
   PORT=3000
   ```

   For Atlas, replace the URI with your Atlas connection string.

3. Start the server:

   ```bash
   npm start
   ```

   The API runs at `http://localhost:3000/`.

## API Usage

Add a student:

```bash
curl -X POST http://localhost:3000/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Aarav Sharma","email":"aarav@example.com","age":20,"course":"B.Tech CSE"}'
```

Get all students, or only students aged 20 and above:

```bash
curl http://localhost:3000/students
curl "http://localhost:3000/students?minAge=20"
```

Get, update and delete a student by ID (replace `<id>` with the
student's `_id` from the POST response):

```bash
curl http://localhost:3000/students/<id>

curl -X PUT http://localhost:3000/students/<id> \
  -H "Content-Type: application/json" \
  -d '{"age":21}'

curl -X DELETE http://localhost:3000/students/<id>
```
