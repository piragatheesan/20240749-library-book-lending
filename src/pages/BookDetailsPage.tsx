import { Link, useParams } from 'react-router-dom'
import { useBooks } from '../hooks/useBooks'

function BookDetailsPage() {
  const { id } = useParams()
  const { books, loading, error } = useBooks()

  if (loading) return <p>Loading book...</p>
  if (error) return <p role="alert">{error}</p>

  const book = books.find((b) => b.id === Number(id))
  if (!book) return <p>Book not found.</p>

  return (
    <section>
      <h1>{book.title}</h1>
      <p>Author: {book.author}</p>
      <p>Category: {book.category}</p>
      <p>Year: {book.year}</p>
      <p>{book.available ? 'Available' : 'On loan'}</p>
      <Link to="/">Back to books</Link>
    </section>
  )
}

export default BookDetailsPage