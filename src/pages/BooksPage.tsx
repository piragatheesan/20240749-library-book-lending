import BookCard from '../components/BookCard'
import { useBooks } from '../hooks/useBooks'
import { useBookStore } from '../store/bookStore'

function BooksPage() {
  const { books, loading, error } = useBooks()
  const deleteBook = useBookStore((state) => state.deleteBook)

  function handleDelete(id: number) {
    if (window.confirm('Are you sure you want to delete this book?')) {
      deleteBook(id)
    }
  }

  if (loading) return <p>Loading books...</p>
  if (error) return <p role="alert">{error}</p>
  if (books.length === 0) return <p>No books found.</p>

  return (
    <section>
      <h1>Library Books</h1>
      <p>Changes are kept in memory only and reset when you refresh the page.</p>
      <div className="book-grid">
        {books.map((book) => (
          <BookCard key={book.id} book={book} onDelete={handleDelete} />
        ))}
      </div>
    </section>
  )
}

export default BooksPage