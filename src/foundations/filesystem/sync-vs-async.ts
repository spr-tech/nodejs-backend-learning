import { readFileSync, writeFileSync } from "node:fs";


console.log("Application started")

writeFileSync("student.txt", "I am learning Node.js with typescript");
console.log("file created");

const content = readFileSync("student.txt", "utf8");
console.log(content);

console.log("Application finished")

