// MongoDB connection using Mongoose.
// The connection is cached so Vercel serverless functions reuse it
// instead of opening a new connection on every request.

const mongoose = require("mongoose");

let cached = global.mongooseCache;
if (!cached) {
  cached = global.mongooseCache = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) return cached.conn;
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not set. Add it in .env or Vercel settings.");
  }
  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.MONGODB_URI);
  }
  cached.conn = await cached.promise;
  return cached.conn;
}

module.exports = connectDB;
