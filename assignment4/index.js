// Assignment 4: Railway Ticket Booking GraphQL API
// Express + express-graphql with GraphiQL enabled.
// Trains, passengers and bookings with nested queries, an enum,
// and seat-availability validation.

const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const { buildSchema } = require("graphql");

// ---------- Sample data ----------
const trains = [
  { id: "1", trainNumber: "12951", name: "Mumbai Rajdhani", source: "Delhi", destination: "Mumbai", availableSeats: 50 },
  { id: "2", trainNumber: "12002", name: "Shatabdi Express", source: "Delhi", destination: "Bhopal", availableSeats: 30 },
  { id: "3", trainNumber: "22691", name: "Rajdhani Express", source: "Delhi", destination: "Bengaluru", availableSeats: 0 },
  { id: "4", trainNumber: "12127", name: "Intercity Express", source: "Mumbai", destination: "Pune", availableSeats: 20 },
];

const passengers = [
  { id: "1", name: "Aarav Sharma", age: 24 },
];

const bookings = [
  { pnr: "PNR100001", trainId: "1", passengerId: "1", seatClass: "AC_3", status: "CONFIRMED" },
];

let nextPassengerId = 2;
let nextPnrNumber = 100002;

// ---------- GraphQL schema ----------
const schema = buildSchema(`
  enum SeatClass {
    SLEEPER
    AC_3
    AC_2
  }

  type Train {
    id: ID
    trainNumber: String
    name: String
    source: String
    destination: String
    availableSeats: Int
  }

  type Passenger {
    id: ID
    name: String
    age: Int
    bookings: [Booking]
  }

  type Booking {
    pnr: String
    train: Train
    passenger: Passenger
    seatClass: SeatClass
    status: String
  }

  input BookingInput {
    passengerName: String!
    age: Int!
    trainId: ID!
    seatClass: SeatClass!
  }

  type Query {
    searchTrains(source: String, destination: String): [Train]
    bookingByPNR(pnr: String!): Booking
  }

  type Mutation {
    bookTicket(input: BookingInput!): Booking
    cancelTicket(pnr: String!): Booking
  }
`);

// ---------- Nested object resolvers ----------
// A booking returns its train and passenger as nested objects,
// and a passenger returns their bookings as a nested list.
function bookingView(booking) {
  return {
    pnr: booking.pnr,
    seatClass: booking.seatClass,
    status: booking.status,
    train: () => trains.find((t) => t.id === booking.trainId),
    passenger: () => {
      const passenger = passengers.find((p) => p.id === booking.passengerId);
      return passengerView(passenger);
    },
  };
}

function passengerView(passenger) {
  return {
    id: passenger.id,
    name: passenger.name,
    age: passenger.age,
    bookings: () =>
      bookings
        .filter((b) => b.passengerId === passenger.id)
        .map(bookingView),
  };
}

// ---------- Resolvers ----------
const root = {
  // Filter trains by route (source / destination), check live seats
  searchTrains: ({ source, destination }) => {
    return trains.filter((train) => {
      const sourceMatch =
        !source || train.source.toLowerCase() === source.toLowerCase();
      const destinationMatch =
        !destination ||
        train.destination.toLowerCase() === destination.toLowerCase();
      return sourceMatch && destinationMatch;
    });
  },

  // Fetch nested ticket, train & passenger info by PNR
  bookingByPNR: ({ pnr }) => {
    const booking = bookings.find((b) => b.pnr === pnr);
    if (!booking) {
      throw new Error(`Booking not found for PNR ${pnr}`);
    }
    return bookingView(booking);
  },

  // Validate seat availability, deduct seat & generate PNR
  bookTicket: ({ input }) => {
    const train = trains.find((t) => t.id === String(input.trainId));
    if (!train) {
      throw new Error(`Train with ID ${input.trainId} not found`);
    }
    if (train.availableSeats <= 0) {
      throw new Error(
        `No seats available on train ${train.trainNumber} (${train.name})`
      );
    }

    // Reuse the passenger if they already exist, otherwise create one
    let passenger = passengers.find(
      (p) => p.name.toLowerCase() === input.passengerName.toLowerCase()
    );
    if (!passenger) {
      passenger = {
        id: String(nextPassengerId++),
        name: input.passengerName,
        age: input.age,
      };
      passengers.push(passenger);
    }

    train.availableSeats -= 1; // deduct one seat

    const booking = {
      pnr: `PNR${nextPnrNumber++}`,
      trainId: train.id,
      passengerId: passenger.id,
      seatClass: input.seatClass,
      status: "CONFIRMED",
    };
    bookings.push(booking);
    return bookingView(booking);
  },

  // Cancel booking & restore available seat count
  cancelTicket: ({ pnr }) => {
    const booking = bookings.find((b) => b.pnr === pnr);
    if (!booking) {
      throw new Error(`Booking not found for PNR ${pnr}`);
    }
    if (booking.status === "CANCELLED") {
      throw new Error(`Booking ${pnr} is already cancelled`);
    }
    booking.status = "CANCELLED";

    const train = trains.find((t) => t.id === booking.trainId);
    if (train) train.availableSeats += 1; // restore one seat

    return bookingView(booking);
  },
};

const app = express();

app.use(
  "/graphql",
  graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true,
  })
);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
