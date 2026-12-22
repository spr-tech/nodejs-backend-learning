# JavaScript Runtime and Global Objects

## 1. JavaScript vs Node.js

JavaScript is a programming language used to write instructions that a computer can execute.

Node.js is a JavaScript runtime environment that allows JavaScript to run outside the browser, such as on a server.

Node.js provides additional APIs that allow JavaScript to interact with the operating system, read files, communicate over networks, and perform other backend operations.

**Key distinction:**
- JavaScript is the language.
- Node.js provides the runtime environment and additional capabilities.

## 2. What is a JavaScript Runtime?

A runtime environment provides everything needed to execute JavaScript code.

Different environments provide different capabilities.

For example:
- Browsers provide APIs such as `document` and `window`.
- Node.js provides APIs such as `process` and `node:fs`.

Both environments can execute JavaScript, but their available APIs are different.

## 3. Objects, Properties and Methods

An object is a data structure that stores related information and functionality as key-value pairs.

Example:

```ts
const student = {
  name: "Muiz",
  age: 25,
  greet() {
    console.log("Hello!");
  }
};
```

- `student` is an object.
- `name` and `age` are properties.
- `greet()` is a method because it is a function associated with the object.

## 4. Global Objects in Node.js

A global object is an object provided by the runtime whose properties can be accessed throughout the environment without importing or creating it yourself.

Node.js provides globally available objects, including `process`.

For example:

```ts
console.log(process.version);
console.log(process.platform);
console.log(process.cwd());
```

Here:
- `process` is the object.
- `version`, `platform` and `cwd()` provide information about the running Node.js process.

`version` and `platform` are properties, while `cwd()` is a method.

## 5. V8 JavaScript Engine

V8 is Google's open-source JavaScript engine.

Its responsibility is to execute JavaScript code.

Node.js uses V8 to execute JavaScript, while Node.js provides additional APIs that allow JavaScript to interact with the operating system and perform backend operations.

**Important:** V8 executes JavaScript; it does not independently provide Node.js filesystem or networking APIs.
