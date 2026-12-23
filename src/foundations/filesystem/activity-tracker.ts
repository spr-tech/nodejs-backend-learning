import { writeFile, readFile, appendFile } from "node:fs";

console.log("Activity tracker started");

writeFile(
  "activity.txt",
  "Student: Muizz, Activity: Learning Node.js",
  (err) => {
    if (err) {
      console.log("File creation failed", err.message);
      return;
    }

    console.log("Student information saved");

    readFile("activity.txt", "utf-8", (err, data) => {
      if (err) {
        console.log("File read failed", err.message);
        return;
      }

      console.log(data);
      console.log("Initial retrieval completed");

      appendFile(
        "activity.txt",
        "Progress: Learning asynchronous programming",
        (err) => {
          if (err) {
            console.log("File edit failed", err.message);
            return;
          }

          console.log("Studendt progress updated");

          readFile("activity.txt", "utf-8", (err, data) => {
            if (err) {
              console.log("File read failed", err.message);
              return;
            }
            console.log(data);
            console.log("Final retrieval completed");
          });
        },
      );
    });
  },
);

console.log("Activity tracked finished");
