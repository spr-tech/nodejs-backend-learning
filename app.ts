// import { writeFileSync, readFileSync } from "node:fs";

import { resolveSoa } from "node:dns";

// try {
//   writeFileSync("stu.txt", " i am good");
//   console.log("file created successfully");
// } catch (error: unknown) {
//   if (error instanceof Error) {
//     (console.log("something went wrong"), error.message);
//   } else {
//     console.log(error);
//   }
// }

// const content = readFileSync("stu.txt", "utf8")
// console.log(content)

// console.log("First");

// setTimeout(() => {
//   console.log("Second");
// }, 2000);

// console.log("Third");

// console.log("First");

// setTimeout(() => {
//   console.log("Second");
// }, 2000);

// const start = Date.now();

// while (Date.now() - start < 5000) {
//   // Deliberately block the JavaScript thread
// }

// console.log("Third");

// console.log("Start");

// setTimeout(() => {
//   console.log("First timer");
// }, 3000);

// setTimeout(() => {
//   console.log("Second timer");
// }, 1000);

// console.log("End");

// console.log("first");

// const myPromis = new Promise((resolve) => {
//   console.log("Promise started");
//   console.log(resolve("promise completed "));
// });



// myPromis.then((result) => {
//   console.log(result);
// });

// console.log("End");
// console.log("Last synchronous task");


//comparing promise with set timeout
// console.log("Start");

// setTimeout(() => {
//   console.log("Timeout callback");
// }, 0);

// Promise.resolve().then(() => {
//   console.log("Promise callback");
// });

// console.log("End");


console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve()
  .then(() => {
    console.log('C');
    setTimeout(() => console.log('D'), 0);
  })
  .then(() => console.log('E'));
queueMicrotask(() => console.log('F'));
console.log('G');
