import { Link, useParams } from 'react-router-dom'
import ErrorMessage from '../components/ErrorMessage'
import LoadingMessage from '../components/LoadingMessage'
import PageTitle from '../components/PageTitle'
import { useBooks } from '../hooks/useBooks'

function BookDetailsPage() {
  const { id } = useParams()
  const { books, loading, error } = useBooks()

  if (loading) return <LoadingMessage />
  if (error) return <ErrorMessage message={error} />

  const book = books.find((b) => b.id === Number(id))
  if (!book) return <p>Book not found.</p>

  return (
    <section>
      <PageTitle text={book.title} />
      <p>Author: {book.author}</p>
      <p>Category: {book.category}</p>
      <p>Year: {book.year}</p>
      <p>{book.available ? 'Available' : 'On loan'}</p>
      <Link to="/">Back to books</Link>
    </section>
  )
}

export default BookDetailsPage