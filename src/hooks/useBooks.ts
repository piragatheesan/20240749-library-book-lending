import { useEffect } from 'react'
import { useBookStore } from '../store/bookStore'

export function useBooks() {
  const books = useBookStore((state) => state.books)
  const loading = useBookStore((state) => state.loading)
  const error = useBookStore((state) => state.error)
  const loadBooks = useBookStore((state) => state.loadBooks)

  useEffect(() => {
    loadBooks()
  }, [loadBooks])

  return { books, loading, error }
}