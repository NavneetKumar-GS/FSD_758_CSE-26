# Assignment 1: Product Management REST API

**Objective:** Create a complete Product Management REST API using
Node.js and Express.js with full CRUD functionality.

Product fields: `id`, `name`, `category`, `price`, `quantity`.

## Routes

| Method | Route                        | Operation                  |
|--------|------------------------------|----------------------------|
| GET    | `/products`                  | Display all products       |
| GET    | `/products/:id`              | Display a particular product |
| POST   | `/products`                  | Add a new product          |
| PUT    | `/products/:id`              | Update an existing product |
| DELETE | `/products/:id`              | Delete a product           |
| GET    | `/products/category/:category` | Filter products by category |

Uses `express.json()` for JSON data, `req.params` for the product ID and
`req.body` for POST/PUT data. Specific error messages are returned when
an ID or category is not found (404).

## Run

```
npm install
node index.js
```

## Test

```
curl http://localhost:3000/products
curl http://localhost:3000/products/1
curl http://localhost:3000/products/category/Electronics
curl -X POST http://localhost:3000/products -H "Content-Type: application/json" -d "{\"name\":\"Mouse\",\"category\":\"Electronics\",\"price\":999,\"quantity\":50}"
curl -X PUT http://localhost:3000/products/1 -H "Content-Type: application/json" -d "{\"price\":52000}"
curl -X DELETE http://localhost:3000/products/2
```
