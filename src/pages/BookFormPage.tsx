import { useNavigate, useParams } from 'react-router-dom'
import BookForm from '../components/BookForm'
import { useBooks } from '../hooks/useBooks'
import { useBookStore } from '../store/bookStore'
import type { Book } from '../types/Book'

function BookFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { books, loading, error } = useBooks()
  const addBook = useBookStore((state) => state.addBook)
  const updateBook = useBookStore((state) => state.updateBook)

  const existing = id ? books.find((b) => b.id === Number(id)) : undefined

  function handleSave(data: Omit<Book, 'id'>) {
    if (existing) {
      updateBook({ ...data, id: existing.id })
    } else {
      const newId = books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1
      addBook({ ...data, id: newId })
    }
    navigate('/')
  }

  if (loading) return <p>Loading...</p>
  if (error) return <p role="alert">{error}</p>
  if (id && !existing) return <p>Book not found.</p>

  return (
    <section>
      <h1>{existing ? 'Edit Book' : 'Add Book'}</h1>
      <BookForm key={id ?? 'new'} initialBook={existing} onSave={handleSave} />
    </section>
  )
}

export default BookFormPage