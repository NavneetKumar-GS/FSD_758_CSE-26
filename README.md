# Node.js Experiments

| Folder | Experiment |
|---|---|
| exp1 | Custom EventEmitter, DOM-like event handling, event loop |
| exp2 | CRUD operations on files using the fs module |
| exp3 | Basic HTTP server using http.createServer() |
| exp4 | Basic GraphQL API using express-graphql |
| exp5 | Routes handling GET, POST, PUT, DELETE in Node.js |
| exp6 | Express.js server serving separate HTML files using fs |
| exp7 | Create studentDB database with students collection in MongoDB |
| exp8 | Insert, find, update ($set) and delete in studentDB.students |

## How to run

Open a terminal inside the experiment folder.

- exp1, exp2, exp3, exp5: `node index.js` (no installation needed)
- exp4, exp6, exp7, exp8: first run `npm install`, then `node index.js`
- exp7 and exp8 need MongoDB running locally, or set your Atlas
  connection string: `MONGODB_URI=<your-atlas-uri> node index.js`

Each folder has its own README with the aim, run steps and sample output.
