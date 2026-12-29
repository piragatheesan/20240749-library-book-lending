import type { Book } from '../types/Book'
import { Link } from 'react-router-dom'

interface BookCardProps {
  book: Book
}

function BookCard({ book }: BookCardProps) {
  return (
    <article className="book-card">
      <h2><Link to={`/books/${book.id}`}>{book.title}</Link></h2>
      <p>{book.author}</p>
      <p>{book.category} · {book.year}</p>
      <p>{book.available ? 'Available' : 'On loan'}</p>
    </article>
  )
}

export default BookCard