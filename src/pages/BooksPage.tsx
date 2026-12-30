import BookCard from '../components/BookCard'
import { useBooks } from '../hooks/useBooks'
import { useBookStore } from '../store/bookStore'
import PageTitle from '../components/PageTitle'
import LoadingMessage from '../components/LoadingMessage'
import ErrorMessage from '../components/ErrorMessage'

function BooksPage() {
  const { books, loading, error } = useBooks()
  const deleteBook = useBookStore((state) => state.deleteBook)

  function handleDelete(id: number) {
    if (window.confirm('Are you sure you want to delete this book?')) {
      deleteBook(id)
    }
  }

  if (loading) return <LoadingMessage />
  if (error) return <ErrorMessage message={error} />
  if (books.length === 0) return <PageTitle text="No books found." />

  return (
    <section>
      <PageTitle text="Library Books" />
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