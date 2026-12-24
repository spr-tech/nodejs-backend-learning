import { access } from "node:fs/promises";

access("student.txt")
  .then(() => console.log("File exists and is accessible"))
  .catch((error) => {
    console.error("File not found or inaccessible", error.message);
  });
