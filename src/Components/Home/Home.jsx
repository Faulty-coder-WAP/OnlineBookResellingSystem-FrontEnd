import React from "react";
import axios from "axios";
import BookCard from "./BookCard";
import { useState, useEffect } from "react";

const Home = () => {
  const [books, setbooks] = useState([]);
  useEffect(() => {
    axios
      .get("https://onlinebookresellingsystem-fc.onrender.com/books/getbooks")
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
       {books.map((book)=>{
        <BookCard key={book.id} book={book}/>
       })}
      </div>
      Home
    </>
  );
};

export default Home;
