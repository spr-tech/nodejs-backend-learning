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
  }# Asynchronous Programming in Node.js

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

- **Pending:** The operation is still in progress.
- **Fulfilled:** The operation completed successfully.
- **Rejected:** The operation failed.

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

## 6. Promise Methods

Promises provide three important methods for handling asynchronous operations.

### `.then()` — handles fulfilment

Runs when a Promise is fulfilled successfully.

```ts
writeFile("student.txt", "Learning Node.js")
  .then(() => {
    console.log("File saved successfully");
  });
```

### `.catch()` — handles rejection

Runs when a Promise is rejected.

```ts
writeFile("student.txt", "Learning Node.js")
  .catch((error) => {
    console.error("File operation failed:", error.message);
  });
```

### `.finally()` — runs after settlement

Runs whether a Promise is fulfilled or rejected. It is commonly used for cleanup operations.

```ts
writeFile("student.txt", "Learning Node.js")
  .finally(() => {
    console.log("File operation completed");
  });
```

## 7. Promise Chaining

Promise chaining allows us to execute operations in sequence without deeply nesting callbacks.

Example:

```ts
Promise.resolve(10)
  .then((number) => {
    return number * 2;
  })
  .then((number) => {
    return number + 5;
  })
  .then((result) => {
    console.log(result); // 25
  });
```

**Important rules:**

1. A value returned from `.then()` becomes the value passed to the next `.then()`.
2. If a `.then()` callback throws an error, the chain becomes rejected.
3. A `.catch()` that handles an error allows the chain to continue successfully.
4. `.finally()` runs regardless of the outcome and normally preserves the original result or error.
5. The value returned from a normal `.finally()` callback is ignored.
6. If `.finally()` throws an error or returns a rejected Promise, the chain becomes rejected.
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
