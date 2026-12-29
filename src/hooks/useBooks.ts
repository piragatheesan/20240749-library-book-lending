import { useEffect, useState } from 'react'
import type { Book } from '../types/Book'
import { getBooks } from '../services/bookService'

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      try {
        setBooks(await getBooks())
      } catch {
        setError('Could not load books. Please try again.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return { books, loading, error }
}