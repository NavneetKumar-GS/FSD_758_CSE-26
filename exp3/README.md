# Experiment 3

**Aim:** Create a basic HTTP server using http.createServer(), respond
with "Hello World" and return headers + status code.

## Run

```
node index.js
```

Then open http://localhost:3000/ in the browser.
You will see `Hello World`. The response carries status code `200`
and header `Content-Type: text/plain` (check with `curl -i http://localhost:3000/`).
