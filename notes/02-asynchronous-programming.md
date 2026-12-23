# Asynchronous Programming in Node.js

## 1. What is a Callback Function?

A callback function is a function passed as an argument to another function so that the receiving function can call it later.

Example:

```ts
import { writeFile } from "node:fs";

writeFile("student.txt", "Hello Node.js", (err) => {
  if (err) {
    console.error(err.message);
    return;
  }

  console.log("File created successfully");
});
```

The function passed to `writeFile()` is the callback. Node.js calls it when the file-writing operation completes.

**Important distinction:**

- `callback` passes the function itself.
- `callback()` executes the function immediately.

## 2. Callback Hell

Callback hell occurs when multiple dependent asynchronous operations are nested inside one another.

This can make code:

- Difficult to read.
- Difficult to maintain.
- Difficult to debug.
- Repetitive when handling errors.

## 3. Promises

A Promise is a JavaScript object that represents the eventual outcome of an asynchronous operation.

A Promise has three states:

- Pending: the operation is still in progress.
- Fulfilled: the operation completed successfully.
- Rejected: the operation failed.

Node.js provides Promise-based filesystem operations through:

```ts
import { writeFile, readFile } from "node:fs/promises";
```

Unlike callback-based filesystem operations, these methods return Promises.

## 4. Async and Await

The `async` keyword declares an asynchronous function.

The `await` keyword pauses execution of the current async function until the Promise settles.

Example:

```ts
async function testWriteFile() {
  await writeFile("student.txt", "Hello Node.js");
  console.log("File created successfully");
}
```

**Important:**

- `await` pauses the current async function.
- It does not block the entire Node.js process or JavaScript thread.
- Other JavaScript work can continue while the operation is pending.
- Top-level `await` pauses execution of the current module.

## 5. Error Handling with Try/Catch

When an awaited Promise rejects, JavaScript throws an error.

We can handle that error using `try/catch`.

Example:

```ts
async function testWriteFile() {
  try {
    await writeFile("student.txt", "Hello Node.js");
    console.log("File created successfully");
  } catch (err) {
    if (err instanceof Error) {
      console.error("Operation failed:", err.message);
    }
  }
}
```

If an operation fails inside the `try` block:

- The remaining statements in that `try` block are skipped.
- Execution moves to the `catch` block.
- After the `catch` block, execution can continue.

**Key distinction:**

- Promises represent asynchronous outcomes.
- `async/await` makes Promise-based code easier to read.
- `try/catch` handles errors from rejected Promises.
