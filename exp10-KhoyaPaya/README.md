# KhoyaPaya - College Lost and Found Board

A simple lost and found notice board for college students. Post what you
lost, post what you found, search the board, and mark an item as returned
when it reaches back to its owner.

## Features

- Post a lost or found item (title, category, location, contact, details)
- Full CRUD: create, read, update and delete posts
- Search by item, place or keyword
- Filter by Lost / Found and by category
- Mark an item as "Returned to Owner" (and reopen if needed)
- Live stats: total posts, lost items, returned items

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript (fetch API)
- **Backend:** Node.js + Express (REST API)
- **Data:** In-memory store with sample data (no database setup needed)
- **Deployment:** Vercel (serverless function)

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

```bash
npm install
npm start
```

Then open http://localhost:3000

## Project Structure

```
KhoyaPaya/
  api/index.js      Vercel serverless entry
  public/           Frontend (index.html, style.css, script.js)
  app.js            Express app and all API routes
  server.js         Local server entry
  vercel.json       Vercel routing config
  package.json
```

## Future Improvements

- MongoDB database so posts are stored permanently
- Login so only the owner can edit or delete their post
- Photo upload for the item

## Author

Navneet Kumar
