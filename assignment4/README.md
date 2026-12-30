# Assignment 4: Railway Ticket Booking GraphQL API

**Objective:** Build a multi-relational GraphQL API using Express and
express-graphql to manage trains, passengers and ticket bookings with
nested queries, enums and seat-availability validation.

Schema types: `Train` (id, trainNumber, name, source, destination,
availableSeats), `Passenger` (id, name, age, nested bookings) and
`Booking` (pnr, nested train, nested passenger, seatClass enum
`SLEEPER`/`AC_3`/`AC_2`, status).

## Operations

| Type     | Operation                        | Description                              |
|----------|----------------------------------|------------------------------------------|
| Query    | `searchTrains(source, destination)` | Filter trains by route, check live seats |
| Query    | `bookingByPNR(pnr)`              | Fetch nested ticket, train & passenger   |
| Mutation | `bookTicket(input)`              | Validate seats, deduct seat, generate PNR |
| Mutation | `cancelTicket(pnr)`              | Cancel booking, restore seat count       |

Booking is prevented when `availableSeats <= 0` with a custom GraphQL
error (try train ID `3`, which has 0 seats).

## Run

```
npm install
node index.js
```

Then open http://localhost:4000/graphql (GraphiQL) and try:

```graphql
{
  searchTrains(source: "Delhi", destination: "Mumbai") {
    id
    trainNumber
    name
    availableSeats
  }
}
```

```graphql
mutation {
  bookTicket(input: {
    passengerName: "Priya Verma"
    age: 22
    trainId: "1"
    seatClass: AC_2
  }) {
    pnr
    status
    seatClass
    train { name trainNumber availableSeats }
    passenger { name age bookings { pnr status } }
  }
}
```

```graphql
{
  bookingByPNR(pnr: "PNR100001") {
    pnr
    status
    train { name source destination }
    passenger { name age }
  }
}
```

```graphql
mutation {
  cancelTicket(pnr: "PNR100001") {
    pnr
    status
    train { name availableSeats }
  }
}
```
