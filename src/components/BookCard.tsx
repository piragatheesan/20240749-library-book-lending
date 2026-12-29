import type { Book } from '../types/Book'

interface BookCardProps {
  book: Book
}

function BookCard({ book }: BookCardProps) {
  return (
    <article className="book-card">
      <h2>{book.title}</h2>
      <p>{book.author}</p>
      <p>{book.category} · {book.year}</p>
      <p>{book.available ? 'Available' : 'On loan'}</p>
    </article>
  )
}

export default BookCard