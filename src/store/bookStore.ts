import { create } from 'zustand'
import type { Book } from '../types/Book'
import { getBooks } from '../services/bookService'

interface BookStore {
  books: Book[]
  loading: boolean
  error: string
  loaded: boolean
  loadBooks: () => Promise<void>
  addBook: (book: Book) => void
  updateBook: (book: Book) => void
  deleteBook: (id: number) => void
}

export const useBookStore = create<BookStore>((set, get) => ({
  books: [],
  loading: true,
  error: '',
  loaded: false,

  loadBooks: async () => {
    if (get().loaded) return
    try {
      const data = await getBooks()
      set({ books: data, loaded: true })
    } catch {
      set({ error: 'Could not load books. Please try again.' })
    } finally {
      set({ loading: false })
    }
  },

  addBook: (book) => set({ books: [...get().books, book] }),

  updateBook: (book) =>
    set({ books: get().books.map((b) => (b.id === book.id ? book : b)) }),

  deleteBook: (id) =>
    set({ books: get().books.filter((b) => b.id !== id) }),
}))