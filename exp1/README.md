# Experiment 1

**Aim:** Create a custom EventEmitter that triggers "greet" or "exit",
simulate DOM-like event handling in Node.js using events, and visualize
the event loop using setTimeout, setImmediate and process.nextTick.

## Run

```
node index.js
```

## Sample output

```
--- Part 1: Custom EventEmitter ---
Hello, Navneet!
Goodbye! Program is exiting.

--- Part 2: DOM-like event handling ---
Button was clicked!
Input value changed to: Hello Node.js

--- Part 3: Event loop ---
1. Start (synchronous)
2. End (synchronous)
3. process.nextTick callback (runs before timers/immediate)
3b. Promise callback (microtask, after nextTick)
4. setTimeout callback (timers phase)
5. setImmediate callback (check phase)
```

Note: setTimeout(0) and setImmediate order can swap in the main module.
