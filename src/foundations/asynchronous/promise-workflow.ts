import { writeFile } from "node:fs/promises";

writeFile("promise-workflow.txt", "Learning Promise methods in Node.js")
  .then(() => {
    console.log("FIle saved successfully");
  })
  .catch((error) => {
    console.error("File operation failed", error.message);
  })
  .finally(() => {
    console.log("File operation completed");
  });
