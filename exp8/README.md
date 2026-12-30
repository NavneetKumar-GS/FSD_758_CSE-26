# Experiment 8

**Aim:** Perform the following on studentDB.students collection:
insert 5 student records, find all students older than 20, update a
student's age using $set, and delete one student.

## Run

MongoDB must be running locally (or use Atlas via MONGODB_URI).

```
npm install
node index.js
```

## Same operations in mongosh (shell)

```
use studentDB
db.students.insertMany([
  { name: "Aarav", age: 20, course: "B.Tech CSE" },
  { name: "Priya", age: 22, course: "B.Tech CSE" },
  { name: "Rohan", age: 19, course: "B.Tech IT" },
  { name: "Sneha", age: 23, course: "B.Tech CSE" },
  { name: "Karan", age: 21, course: "B.Tech ECE" }
])
db.students.find({ age: { $gt: 20 } })
db.students.updateOne({ name: "Rohan" }, { $set: { age: 20 } })
db.students.deleteOne({ name: "Karan" })
```
