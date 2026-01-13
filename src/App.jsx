import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);

  const searchBooks = async () => {
    try {
      const response = await axios.get(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
      );
      console.log(response.data.items);

      if (response.data.items) {
        setBooks(response.data.items);
      } else {
        setBooks([]);
      }
    } catch (error) {
      console.error("Error fetching books", error);
      setBooks([]);
    }
  };

  useEffect(() => {
    if (query.trim() === "") {
      setBooks([]);
      return;
    }

    const timeoutId = setTimeout(() => {
      searchBooks();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [query]);

  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for books..."
      />

      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.volumeInfo?.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;