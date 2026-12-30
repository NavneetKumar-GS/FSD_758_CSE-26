// Experiment 4: Basic GraphQL API using express-graphql

const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

// Sample data
const students = [
  { id: 1, name: "Aarav", age: 20, course: "B.Tech CSE" },
  { id: 2, name: "Priya", age: 21, course: "B.Tech CSE" },
  { id: 3, name: "Rohan", age: 19, course: "B.Tech IT" },
];

// GraphQL schema
const schema = buildSchema(`
  type Student {
    id: Int
    name: String
    age: Int
    course: String
  }

  type Query {
    hello: String
    students: [Student]
    student(id: Int): Student
  }
`);

// Resolver functions
const root = {
  hello: () => "Hello from GraphQL!",
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id),
};

const app = express();

app.use(
  "/graphql",
  graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true, // enables the GraphiQL interface in the browser
  })
);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
