import React from "react";

const BookCard = ({ book }) => {
  return (
    <div className="card">
      <div className="bookimg">
      <img className="img"  src={book.imageUrl} />
      </div>

      <div className="details">
        <h3>BookName:{book.bookName}</h3>
        <h3>Sellername:{book.postedBy}</h3>
        <h3>SellingPrice:{book.price}</h3>
      </div>
    </div>
  );
};

export default BookCard;
