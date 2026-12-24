import { mkdir } from "node:fs/promises";

mkdir("student-files", { recursive: true }) //recursive: if the file exist it doesnt throw an error
  .then(() => {
    console.log("Directory created");
  })
  .catch((error) => console.error("interrupted", error.message));
