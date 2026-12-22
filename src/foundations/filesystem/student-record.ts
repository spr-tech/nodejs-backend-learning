import { readFile, writeFile } from "node:fs";

console.log("Student record system started");

writeFile(
  "student-record.txt",
  "Name: Muiz, Course: Backend Engineering, Level: Beginner",
  (err) => {
    if (err) {
      console.log("file creation failed", err.message);
      return;
    }

    console.log("Student record saved");

    readFile("student-record.txt", "utf-8", (err, data) => {
      if (err) {
        console.log("file read failed", err.message);
        return;
      }
      console.log(data);
    });
    console.log("Student record retrieved successfully");
  },
);

console.log("Application finished");
