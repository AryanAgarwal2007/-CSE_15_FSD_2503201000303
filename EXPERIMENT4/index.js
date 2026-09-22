const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

const app = express();

const schema = buildSchema(`
  type User {
    id: ID!
    name: String!
    email: String!
  }

  type Query {
    hello: String!
    user(id: ID!): User
  }
`);

const users = [
  {
    id: "1",
    name: "Aman",
    email: "aman@gmail.com",
  },
  {
    id: "2",
    name: "Rahul",
    email: "rahul@gmail.com",
  },
];

const root = {
  hello: () => {
    return "Hello GraphQL!";
  },

  user: ({ id }) => {
    return users.find((user) => user.id === id);
  },
};

app.use(
  "/graphql",
  graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true,
  }),
);

app.listen(4000, () => {
  console.log("Server running on http://localhost:4000/graphql");
});
