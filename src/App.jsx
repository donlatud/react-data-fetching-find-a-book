import "./App.css";
import { useState } from "react";
import axios from "axios";

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  const queryBooks = async (query) => {
    if (!query.trim()) {
      setBooks([]);
      return;
    }

    setLoading(true);
    try {
      const response = await axios.get(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
      );
      setBooks(response.data.items || []);
    } catch (error) {
      console.log("Not found books", error);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    queryBooks(value);
  };

  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input 
        type="text" 
        placeholder="Search for a book" 
        value={searchQuery}
        onChange={handleInputChange}
      />
      {loading && <p>Loading...</p>}
      <ul>
        {books.map((book) => (
          <li key={book.id}>
            {book.volumeInfo?.title || 'No title available'}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
