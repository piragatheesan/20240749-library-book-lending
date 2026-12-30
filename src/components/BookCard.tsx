import { Link } from 'react-router-dom'
import type { Book } from '../types/Book'
import { useAuthStore } from '../store/authStore'
import Button from './Button'

interface BookCardProps {
  book: Book
  onDelete: (id: number) => void
}

function BookCard({ book, onDelete }: BookCardProps) {
  const token = useAuthStore((state) => state.token)

  return (
    <article className="book-card">
      <h2><Link to={`/books/${book.id}`}>{book.title}</Link></h2>
      <p>{book.author}</p>
      <p>{book.category} · {book.year}</p>
      <p>{book.available ? 'Available' : 'On loan'}</p>
      {token && (
        <>
          <p><Link to={`/books/${book.id}/edit`}>Edit</Link></p>
          <Button label="Delete" onClick={() => onDelete(book.id)} />
        </>
      )}
    </article>
  )
}

export default BookCard