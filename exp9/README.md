# Experiment 9

**Aim:** Create a REST API using Express and MongoDB:

- `POST /students` - Add a new student
- `GET /students` - Retrieve all students
- `PUT /students/:id` - Update a student by ID
- `DELETE /students/:id` - Delete a student

Data is stored in the `studentDB.students` collection.

## Run

MongoDB must be running locally (or use Atlas via MONGODB_URI).

```
npm install
node index.js
```

## Test the routes (in another terminal)

Add a student (note the `_id` in the response, it is used below):

```
curl -X POST http://localhost:3000/students -H "Content-Type: application/json" -d "{\"name\":\"Aarav\",\"age\":20,\"course\":\"B.Tech CSE\"}"
```

Get all students:

```
curl http://localhost:3000/students
```

Update a student (replace `<id>` with the `_id` from above):

```
curl -X PUT http://localhost:3000/students/<id> -H "Content-Type: application/json" -d "{\"name\":\"Aarav\",\"age\":21,\"course\":\"B.Tech CSE\"}"
```

Delete a student:

```
curl -X DELETE http://localhost:3000/students/<id>
```
