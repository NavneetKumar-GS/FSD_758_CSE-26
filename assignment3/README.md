# Assignment 3: Static File & Custom Header Server in Node.js

**Objective:** Build a Node.js HTTP server using http.createServer() that
serves plain text, HTML and JSON responses with proper HTTP status codes
and custom headers.

## Routes

| Method | Route    | Operation                                |
|--------|----------|------------------------------------------|
| GET    | `/`      | Plain text greeting, 200 status code     |
| GET    | `/about` | Simple HTML page with custom headers     |
| GET    | `/info`  | Server & request metadata in JSON        |
| ANY    | `/*`     | 404 Not Found with error message         |

Headers are set with `res.writeHead()` (`Content-Type`, `Cache-Control`,
and custom `X-Custom-Header` / `X-Server-Name`), responses are ended with
`res.end()`, and the server URL and port are logged on startup.

## Run

```
node index.js
```

No installation needed. Then open http://localhost:3000/,
http://localhost:3000/about and http://localhost:3000/info.
Check headers and status codes with `curl -i http://localhost:3000/about`.
