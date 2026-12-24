import { unlink, mkdir } from "node:fs/promises";

unlink("student.txt")
  .then(() => console.log("File deleted successfully"))
  .catch((err) => console.error("file deletion interrupted", err.message));


