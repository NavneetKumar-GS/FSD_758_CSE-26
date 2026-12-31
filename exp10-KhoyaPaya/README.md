# KhoyaPaya - College Lost and Found Board (MERN Stack)

A lost and found notice board for college students, built on the MERN
stack. Post what you lost, post what you found, search the board, and
mark an item as returned when it reaches back to its owner.

## Tech Stack (MERN)

- **M - MongoDB:** database, accessed through Mongoose (schema + validation)
- **E - Express:** backend REST API
- **R - React:** frontend (built with Vite)
- **N - Node.js:** server runtime

## Features

- Post a lost or found item (title, category, location, contact, details)
- Full CRUD: create, read, update and delete posts
- Search by item, place or keyword
- Filter by Lost / Found and by category
- Mark an item as "Returned to Owner" (and reopen if needed)
- Live stats: total posts, lost items, returned items
- Sample data is added automatically on first run

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/items` | Get all items (supports `?search=`, `?type=`, `?category=`) |
| GET | `/api/items/:id` | Get one item |
| POST | `/api/items` | Create a new post |
| PUT | `/api/items/:id` | Update a post |
| PATCH | `/api/items/:id/resolve` | Mark returned / reopen |
| DELETE | `/api/items/:id` | Delete a post |

## Run Locally

You need MongoDB running locally, or a free MongoDB Atlas cluster.

1. Create a `.env` file in the project root (copy `.env.example`):
   ```
   MONGODB_URI=mongodb://127.0.0.1:27017/khoyapaya
   PORT=3000
   ```
2. Install backend packages and start the server:
   ```bash
   npm install
   npm start
   ```
3. In a second terminal, start the React frontend:
   ```bash
   cd client
   npm install
   npm run dev
   ```
4. Open the Vite link shown in the terminal (usually http://localhost:5173).

## Project Structure

```
KhoyaPaya-MERN/
  api/index.js              Vercel serverless entry for the API
  client/                   React frontend (Vite)
    src/App.jsx             Main React component
    src/main.jsx            React entry point
    src/style.css           Styles
  server/                   Express backend
    config/db.js            MongoDB connection (Mongoose)
    config/seed.js          Sample data on first run
    models/Item.js          Mongoose schema
    controllers/            CRUD logic
    routes/itemRoutes.js    API routes
    app.js                  Express app
    server.js               Local server entry
  vercel.json               Vercel build + routing config
  package.json              Backend packages
```

## Deployment

Deployed on Vercel: the React app is built from `client/`, the Express
API runs as a serverless function, and data is stored in MongoDB Atlas.
The Atlas connection string is set as the `MONGODB_URI` environment
variable on Vercel.

## Future Improvements

- Login so only the owner can edit or delete their post
- Photo upload for the item
- Email notification when a matching item is posted

## Author

Navneet Kumar
