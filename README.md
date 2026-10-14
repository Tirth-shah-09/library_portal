# Online Library Portal (React + Express + MongoDB)

Requires Node.js 18+ and MongoDB running on mongodb://localhost:27017
Books must already be inserted in database "library", collection "books".

## Backend (Terminal 1)
cd backend
npm install
npm start
-> http://localhost:5000/api/books

## Frontend (Terminal 2)
cd frontend
npm install
npm run dev
-> http://localhost:5173

## Structure
backend/server.js          Express API + MongoDB connection (Mongoose)
backend/models/Book.js     Book schema
frontend/src/App.jsx       State (books, search), fetch with useEffect
frontend/src/components    Header, SearchBar, BookList, BookCard
