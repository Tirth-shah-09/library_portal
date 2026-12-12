# Online Library Portal (React + Express + MongoDB)

Requires Node.js 18+ and MongoDB running on mongodb://localhost:27017
Books must already be inserted in database "library", collection "books".

## Backend (Terminal 1)
cd backend
npm install
npm start
Backend URL
https://library-portal-1-r240.onrender.com/api/books


## Frontend (Terminal 2)
cd frontend
npm install
npm run dev
Frontend URL
https://library-portal-delta.vercel.app/

## Structure
backend/server.js          Express API + MongoDB connection (Mongoose)
backend/models/Book.js     Book schema
frontend/src/App.jsx       State (books, search), fetch with useEffect
frontend/src/components    Header, SearchBar, BookList, BookCard
