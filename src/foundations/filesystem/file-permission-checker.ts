import { access, writeFile, readFile, appendFile, rename } from "node:fs/promises";
import { constants } from "node:fs";

async function fileOperations() {
  try {
    await writeFile(
      "student.txt",
      "i am learing Node.js file system operations",
    );
    console.log("File creation successful");

    await access("student.txt", constants.R_OK);
    console.log("Read permission available");

    await access("student.txt", constants.W_OK);
    console.log("write permission available");

    await access("student.txt", constants.X_OK);
    console.log("Execution permission available");

    const content = await readFile("student.txt", "utf-8");
    console.log("File read successful \n File contents: \n", content);

    await appendFile("student.txt", ` \n I understand file permissions`);
    console.log("file updated successfully");

    const updatedContent = await readFile("student.txt", "utf-8");
    console.log("File read successful \n Updated contents: \n", updatedContent);
  } catch (error) {
    if (error instanceof Error) {
      console.error("something went wrong", error.message);
    }
  }
}

fileOperations();

