import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import BookCard from './BookCard'

const book = {
  id: 1,
  title: 'Dune',
  author: 'Frank Herbert',
  category: 'Science Fiction',
  year: 1965,
  available: true,
}

test('shows the book title and author', () => {
  render(
    <MemoryRouter>
      <BookCard book={book} onDelete={() => {}} />
    </MemoryRouter>,
  )

  expect(screen.getByText('Dune')).toBeInTheDocument()
  expect(screen.getByText('Frank Herbert')).toBeInTheDocument()
})