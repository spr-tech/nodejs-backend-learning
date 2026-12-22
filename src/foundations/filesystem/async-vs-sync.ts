import { readFile, writeFile } from "node:fs";

console.log("Application started");

writeFile("async-student.txt", "Learning asynchronous Node.js", (err) => {
  if (err) {
    console.log("File creation failed", err.message);
    return;
  }
  console.log("File created successfully");

  console.log("Starting file read");

  readFile("async-student.txt", "utf-8", (err, data) => {
    if (err) {
      console.log("File read failed", err.message);
      return;
    }
    console.log("Finished initiating file read");
    console.log(data);
  });
});
console.log("Application finished");
