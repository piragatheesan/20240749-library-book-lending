import { Link, useParams } from 'react-router-dom'
import BookCover from '../components/BookCover'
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
  if (!book) return <p>Book not found. <Link to="/">Back to books</Link></p>

  return (
    <section>
      <PageTitle text={book.title} />
      <div className="details">
        <div className="details-text">
          <p>{book.description ?? 'No description yet.'}</p>
          <Link to="/">Back to books</Link>
        </div>
        <aside className="infobox">
          <BookCover book={book} />
          <table>
            <tbody>
              <tr><th scope="row">Author</th><td>{book.author}</td></tr>
              <tr><th scope="row">Language</th><td>English</td></tr>
              <tr><th scope="row">Genre</th><td>{book.category}</td></tr>
              <tr><th scope="row">Publisher</th><td>{book.publisher ?? 'Unknown'}</td></tr>
              <tr><th scope="row">Published</th><td>{book.year}</td></tr>
              <tr><th scope="row">Country</th><td>{book.country ?? 'Unknown'}</td></tr>
              <tr><th scope="row">Status</th><td>{book.available ? 'Available' : 'Borrowed'}</td></tr>
            </tbody>
          </table>
        </aside>
      </div>
    </section>
  )
}

export default BookDetailsPage