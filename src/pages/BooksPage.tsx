import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import BookCard from '../components/BookCard'
import ErrorMessage from '../components/ErrorMessage'
import LoadingMessage from '../components/LoadingMessage'
import PageTitle from '../components/PageTitle'
import { useBooks } from '../hooks/useBooks'
import { useBookStore } from '../store/bookStore'

function BooksPage() {
  const { books, loading, error } = useBooks()
  const deleteBook = useBookStore((state) => state.deleteBook)
  const location = useLocation()
  const savedState = location.state as { message?: string } | null
  const [message, setMessage] = useState(savedState?.message ?? '')
  const categories = [...new Set(books.map((book) => book.category))]

  function handleDelete(id: number) {
    if (window.confirm('Are you sure you want to delete this book?')) {
      deleteBook(id)
      setMessage('Book deleted')
    }
  }

  if (loading) return <LoadingMessage />
  if (error) return <ErrorMessage message={error} />

  return (
    <section>
      <PageTitle text="Library Books" />
      {message && <p className="success" role="status">{message}</p>}
      <p>Changes are kept in memory only and reset when you refresh the page.</p>
      {books.length === 0 && <p>No books found.</p>}
      {categories.map((category) => (
        <section key={category}>
          <h2 className="genre-title">{category}</h2>
          <div className="book-grid">
            {books
              .filter((book) => book.category === category)
              .map((book) => (
                <BookCard key={book.id} book={book} onDelete={handleDelete} />
              ))}
          </div>
        </section>
      ))}
    </section>
  )
}

export default BooksPage