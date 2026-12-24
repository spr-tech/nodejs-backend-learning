import { writeFile, rename } from "node:fs/promises";

function fileOperation() {
  writeFile("old-name.txt", "testing rename file operation")
    .then(() => {
      return rename("old-name.txt", "new-name.txt").then(() => {
        console.log("file renamed");
      });
    })
    .catch((err) => {
      console.error("interuptted", err.message);
    });
}

fileOperation();
