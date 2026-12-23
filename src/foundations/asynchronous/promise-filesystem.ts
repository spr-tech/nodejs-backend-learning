import { writeFile } from "node:fs/promises";

async function testWriteFile() {
  try {
    await writeFile("promise-student.txt", "Learning Promises in Node.js");
    console.log("File created successfully");
    console.log("Application finished");
  } catch (err) {
    if (err instanceof Error) console.log("operation failed", err.message);
  }
}

testWriteFile();
