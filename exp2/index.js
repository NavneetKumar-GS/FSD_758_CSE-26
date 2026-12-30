// Experiment 2: CRUD operations on files using the fs module
// Create, Read, Update and Delete a file.

const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "sample.txt");

// 1. CREATE - write a new file
fs.writeFileSync(filePath, "Hello, this is a sample file.\n");
console.log("1. File created: sample.txt");

// 2. READ - read the file content
let content = fs.readFileSync(filePath, "utf8");
console.log("2. File content:");
console.log(content);

// 3. UPDATE - append new content to the file
fs.appendFileSync(filePath, "This line was added later.\n");
console.log("3. File updated (new line appended).");

content = fs.readFileSync(filePath, "utf8");
console.log("   Updated content:");
console.log(content);

// 4. DELETE - remove the file
fs.unlinkSync(filePath);
console.log("4. File deleted: sample.txt");

console.log("\nAll CRUD operations completed successfully.");
