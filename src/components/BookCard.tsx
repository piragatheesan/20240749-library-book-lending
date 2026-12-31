import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import type { Book } from '../types/Book'
import BookCover from './BookCover'
import Button from './Button'

interface BookCardProps {
  book: Book
  onDelete: (id: number) => void
}

function BookCard({ book, onDelete }: BookCardProps) {
  const token = useAuthStore((state) => state.token)

  return (
    <article className="card h-100 shadow-sm book-card">
      <BookCover book={book} />
      <div className="card-body d-flex flex-column text-center">
        <h3 className="card-title h6 book-title">
          <Link to={`/books/${book.id}`}>{book.title}</Link>
        </h3>
        <p className="card-text mb-1">by {book.author}</p>
        <p className="card-text text-secondary">{book.year}</p>
        <div className="mt-auto">
          <span className={`badge ${book.available ? 'text-bg-success' : 'text-bg-primary'}`}>
            {book.available ? 'Available' : 'Borrowed'}
          </span>
          {token && (
            <div className="d-flex justify-content-center gap-2 mt-3">
              <Link className="btn btn-outline-primary" to={`/books/${book.id}/edit`}>Edit</Link>
              <Button label="Delete" onClick={() => onDelete(book.id)} />
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export default BookCard