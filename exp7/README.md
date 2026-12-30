# Experiment 7

**Aim:** Install MongoDB locally (or use MongoDB Atlas). Create a new
database named studentDB with a collection students.

## Steps

1. Install MongoDB Community Server from https://www.mongodb.com/try/download/community
   (or create a free cluster on MongoDB Atlas).
2. Make sure the MongoDB service is running.
3. Run this project:

```
npm install
node index.js
```

For Atlas, pass your connection string:

```
MONGODB_URI=<your-atlas-uri> node index.js
```

## Same thing in mongosh (shell)

```
mongosh
use studentDB
db.createCollection("students")
show collections
```
