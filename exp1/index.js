// Experiment 1
// 1. Custom EventEmitter that triggers "greet" or "exit"
// 2. DOM-like event handling in Node.js using events
// 3. Visualize the event loop using setTimeout, setImmediate, process.nextTick

const EventEmitter = require("events");

// ---------- Part 1: Custom EventEmitter ----------
class MyEmitter extends EventEmitter {
  greet(name) {
    this.emit("greet", name);
  }
  exit() {
    this.emit("exit");
  }
}

const myEmitter = new MyEmitter();

myEmitter.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

myEmitter.on("exit", () => {
  console.log("Goodbye! Program is exiting.");
});

console.log("--- Part 1: Custom EventEmitter ---");
myEmitter.greet("Navneet");
myEmitter.exit();

// ---------- Part 2: DOM-like event handling ----------
// In the browser we write: button.addEventListener("click", handler)
// In Node.js the same idea is done with EventEmitter.
console.log("\n--- Part 2: DOM-like event handling ---");

const button = new EventEmitter();
const input = new EventEmitter();

button.on("click", () => {
  console.log("Button was clicked!");
});

input.on("change", (value) => {
  console.log(`Input value changed to: ${value}`);
});

// Simulating user actions
button.emit("click");
input.emit("change", "Hello Node.js");

// ---------- Part 3: Event loop ----------
console.log("\n--- Part 3: Event loop ---");
console.log("1. Start (synchronous)");

setTimeout(() => {
  console.log("4. setTimeout callback (timers phase)");
}, 0);

setImmediate(() => {
  console.log("5. setImmediate callback (check phase)");
});

process.nextTick(() => {
  console.log("3. process.nextTick callback (runs before timers/immediate)");
});

Promise.resolve().then(() => {
  console.log("3b. Promise callback (microtask, after nextTick)");
});

console.log("2. End (synchronous)");

// Note: in the main module, the order of setTimeout(0) and setImmediate
// can swap depending on the system. nextTick and Promise callbacks
// always run before both of them.
