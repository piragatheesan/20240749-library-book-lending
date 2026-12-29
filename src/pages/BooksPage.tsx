import BookCard from '../components/BookCard'
import { useBooks } from '../hooks/useBooks'

function BooksPage() {
  const { books, loading, error } = useBooks()

  if (loading) return <p>Loading books...</p>
  if (error) return <p role="alert">{error}</p>
  if (books.length === 0) return <p>No books found.</p>

  return (
    <section>
      <h1>Library Books</h1>
      <div className="book-grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  )
}

export default BooksPage