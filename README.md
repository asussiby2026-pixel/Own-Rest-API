# Own Rest API (Node.js + Express + Prisma)

REST API implementing **GET**, **POST**, and **PUT** (plus **DELETE**) across 3 resources using Express and Prisma (SQLite).

## Resources & Endpoints

1. **Authors** (`/api/authors`)
   - `GET /api/authors` — List all authors
   - `GET /api/authors/:id` — Get author by ID
   - `POST /api/authors` — Create an author (`{ "name": "...", "email": "...", "bio": "..." }`)
   - `PUT /api/authors/:id` — Update an author
   - `DELETE /api/authors/:id` — Delete an author

2. **Categories** (`/api/categories`)
   - `GET /api/categories` — List all categories
   - `GET /api/categories/:id` — Get category by ID
   - `POST /api/categories` — Create a category (`{ "name": "...", "description": "..." }`)
   - `PUT /api/categories/:id` — Update a category
   - `DELETE /api/categories/:id` — Delete a category

3. **Books** (`/api/books`)
   - `GET /api/books` — List all books
   - `GET /api/books/:id` — Get book by ID
   - `POST /api/books` — Create a book (`{ "title": "...", "isbn": "...", "publishedYear": 2026, "price": 19.99, "authorId": 1, "categoryId": 1 }`)
   - `PUT /api/books/:id` — Update a book
   - `DELETE /api/books/:id` — Delete a book

## Running from Terminal

```bash
npm install
npx prisma migrate dev --name init
npm start
```

The server runs on `http://localhost:3000`.
