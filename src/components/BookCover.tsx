import type { Book } from '../types/Book'

interface BookCoverProps {
  book: Book
}

function BookCover({ book }: BookCoverProps) {
  if (!book.cover) {
    return <div className="book-cover" aria-hidden="true">{book.title.charAt(0)}</div>
  }

  return (
    <img
      className="book-cover"
      src={`${import.meta.env.BASE_URL}${book.cover}`}
      alt={`Cover of ${book.title}`}
    />
  )
}

export default BookCover