import { writeFile, stat } from "node:fs/promises";

async function fileInfo() {
  try {
    await writeFile("report.txt", "Learning how to use stat");
    console.log("file created successfully");

    const filestats = await stat("report.txt");

    console.log(filestats.size);
    console.log(filestats.isFile());
    console.log("Info received ");
  } catch (error) {
    if (error instanceof Error) console.error(error.message);
  }
}

fileInfo();
