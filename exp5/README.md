# Experiment 5

**Aim:** Create routes that handle GET, POST, PUT, DELETE in Node.js.

## Run

```
node index.js
```

## Test the routes (in another terminal)

```
curl http://localhost:3000/students

curl -X POST http://localhost:3000/students -H "Content-Type: application/json" -d "{\"name\":\"Rohan\",\"age\":19}"

curl -X PUT http://localhost:3000/students/1 -H "Content-Type: application/json" -d "{\"age\":22}"

curl -X DELETE http://localhost:3000/students/2
```
