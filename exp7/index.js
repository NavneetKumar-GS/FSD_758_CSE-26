// Experiment 7: Create a MongoDB database named studentDB
// with a collection named students.
// Requires MongoDB running locally, or set MONGODB_URI for Atlas.

const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });

async function main() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    // Create (or open) the database studentDB
    const db = client.db("studentDB");

    // Create the collection students
    try {
      await db.createCollection("students");
      console.log('Database "studentDB" and collection "students" created.');
    } catch (err) {
      if (err.codeName === "NamespaceExists") {
        console.log('Collection "students" already exists in "studentDB".');
      } else {
        throw err;
      }
    }

    const collections = await db.listCollections().toArray();
    console.log("Collections in studentDB:", collections.map((c) => c.name));
  } catch (err) {
    console.error("Error:", err.message);
    console.error("Make sure MongoDB is running locally, or set MONGODB_URI.");
  } finally {
    await client.close();
  }
}

main();
