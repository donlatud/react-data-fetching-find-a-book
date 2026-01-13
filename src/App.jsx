import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);

  useEffect(() => {
    // ถ้า query ว่าง ให้เคลียร์ผลลัพธ์
    if (query.trim() === "") {
      setBooks([]);
      return;
    }

    // ฟังก์ชันสำหรับเรียก API ค้นหาหนังสือ
    const searchBooks = async () => {
      try {
        const response = await axios.get(
          `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
        );
        if (response.data.items) {
          setBooks(response.data.items);
        } else {
          setBooks([]);
        }
      } catch (error) {
        console.error("Error fetching books:", error);
        setBooks([]);
      }
    };

    // Debouncing: หน่วงเวลาการเรียก API เป็นเวลา 500ms
    // ถ้าผู้ใช้พิมพ์ต่อเนื่องภายใน 500ms จะยกเลิก request เก่าและเริ่มนับเวลาใหม่
    // ทำให้เรียก API เฉพาะเมื่อผู้ใช้หยุดพิมพ์เป็นเวลา 500ms
    const timeoutId = setTimeout(() => {
      searchBooks();
    }, 500);

    // Cleanup function: ยกเลิก timeout ถ้า query เปลี่ยนก่อนที่จะครบ 500ms
    // หรือเมื่อ component unmount
    return () => clearTimeout(timeoutId);
  }, [query]);

  return (
    <div className="App">
      <h1>Find a Book</h1>
      <input
        type="text"
        role="textbox"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for books..."
      />
      <ul>
        {books.map((book) => (
          <li key={book.id}>{book.volumeInfo.title}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
