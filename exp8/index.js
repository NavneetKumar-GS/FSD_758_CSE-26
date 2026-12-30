// Experiment 8: Operations on studentDB.students collection
// 1. Insert 5 student records
// 2. Find all students older than 20
// 3. Update a student's age using $set
// 4. Delete one student

const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });

async function main() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const db = client.db("studentDB");
    const students = db.collection("students");

    // Clear old records so the experiment can be run again cleanly
    await students.deleteMany({});

    // 1. Insert 5 student records
    const records = [
      { name: "Aarav", age: 20, course: "B.Tech CSE" },
      { name: "Priya", age: 22, course: "B.Tech CSE" },
      { name: "Rohan", age: 19, course: "B.Tech IT" },
      { name: "Sneha", age: 23, course: "B.Tech CSE" },
      { name: "Karan", age: 21, course: "B.Tech ECE" },
    ];
    const insertResult = await students.insertMany(records);
    console.log(`\n1. Inserted ${insertResult.insertedCount} student records.`);

    // 2. Find all students older than 20
    const olderThan20 = await students.find({ age: { $gt: 20 } }).toArray();
    console.log("\n2. Students older than 20:");
    olderThan20.forEach((s) => console.log(`   ${s.name} - age ${s.age}`));

    // 3. Update a student's age using $set
    await students.updateOne({ name: "Rohan" }, { $set: { age: 20 } });
    const updated = await students.findOne({ name: "Rohan" });
    console.log(`\n3. Updated Rohan's age using $set. New age: ${updated.age}`);

    // 4. Delete one student
    const deleteResult = await students.deleteOne({ name: "Karan" });
    console.log(`\n4. Deleted ${deleteResult.deletedCount} student (Karan).`);

    // Final list
    const remaining = await students.find().toArray();
    console.log("\nRemaining students:");
    remaining.forEach((s) => console.log(`   ${s.name} - age ${s.age} - ${s.course}`));
  } catch (err) {
    console.error("Error:", err.message);
    console.error("Make sure MongoDB is running locally, or set MONGODB_URI.");
  } finally {
    await client.close();
  }
}

main();
