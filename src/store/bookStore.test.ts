import { useBookStore } from './bookStore'

const book = {
  id: 1,
  title: 'Dune',
  author: 'Frank Herbert',
  category: 'Science Fiction',
  year: 1965,
  available: true,
}

test('adds and deletes a book', () => {
  useBookStore.setState({ books: [] })

  useBookStore.getState().addBook(book)
  expect(useBookStore.getState().books).toHaveLength(1)

  useBookStore.getState().deleteBook(1)
  expect(useBookStore.getState().books).toHaveLength(0)
})