# Experiment 4

**Aim:** Set up a basic GraphQL API using express-graphql.

## Run

```
npm install
node index.js
```

Then open http://localhost:4000/graphql in the browser (GraphiQL).

## Sample queries

```graphql
{
  hello
}
```

```graphql
{
  students {
    id
    name
    age
    course
  }
}
```

```graphql
{
  student(id: 2) {
    name
    age
  }
}
```
