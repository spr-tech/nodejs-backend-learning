import { writeFile } from "node:fs/promises";

writeFile("promise-methods.txt", "Understanding Promise methods")
  .then(() => {
    console.log("File saved successfully");
  })
  .catch((error) => {
    console.error("File saving failed", error.message);
  })
  .finally(() => {
    console.log("Operation attempted");
  });

Promise.resolve(10)
  .then((num) => {
    return num * 2;
  })
  .then((num) => {
    return num + 5;
  })
  .then((num) => {
    console.log(num);
  });
