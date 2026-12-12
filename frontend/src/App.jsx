import { useState, useEffect } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";

function App() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  const URL = import.meta.env.VITE_API_URL;
  console.log(URL)
  useEffect(() => {
    fetch(`${URL}/api/books`)
      .then((res) => {
        if (!res.ok) throw new Error("Server error");
        return res.json();
      })
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Could not load books. Is the backend running?");
        setLoading(false);
      });
  }, [URL]);

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()) ||
      book.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <Header totalBooks={books.length} />
      <SearchBar search={search} onSearchChange={setSearch} />

      {loading && <p className="message">Loading books...</p>}
      {error && <p className="message error">{error}</p>}
      {!loading && !error && <BookList books={filteredBooks} />}
    </div>
  );
}

export default App;
