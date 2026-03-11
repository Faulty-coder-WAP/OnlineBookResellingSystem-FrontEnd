import React from "react";
import axios from "axios";
import BookCard from "./BookCard";
import { useState, useEffect } from "react";
import "./Home.css"

const Home = () => {
  const [books, setbooks] = useState([]);
  useEffect(() => {
    axios
      .get("https://onlinebookresellingsystem-fc.onrender.com/books/getbooks?pageNo=1&pageSize=5")
      .then((response) => {
        setbooks(response.data);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);
  return (
    <>
      <div className="bookcards">
       {books.map((book)=>(
        <BookCard key={book.bookId} book={book}/>
       ))}
      </div>
    </>
  );
};

export default Home;
