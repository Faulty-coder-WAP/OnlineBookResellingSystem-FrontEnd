import React from 'react'

const BookCard = (book) => {
  return (
    <div className='card'>
      <img src={book.url} />
      <h3>{book.title}</h3>
      <h3>{book.postedBy}</h3>
      <h2>{book.price}</h2>
    </div>
  )
}

export default BookCard

