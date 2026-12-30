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
    <article className="card h-100 shadow-sm book-card">
      <div className="card-body d-flex flex-column">
        <h2 className="card-title h5">
          <Link to={`/books/${book.id}`}>{book.title}</Link>
        </h2>
        <p className="card-text mb-1">{book.author}</p>
        <p className="card-text text-secondary">{book.category} · {book.year}</p>
        <p>
          <span className={`badge ${book.available ? 'text-bg-success' : 'text-bg-primary'}`}>
            {book.available ? 'Available' : 'Borrowed'}
          </span>
        </p>
        {token && (
          <div className="d-flex gap-2 mt-auto">
            <Link className="btn btn-outline-primary" to={`/books/${book.id}/edit`}>Edit</Link>
            <Button label="Delete" onClick={() => onDelete(book.id)} />
          </div>
        )}
      </div>
    </article>
  )
}

export default BookCard