import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Book } from '../types/Book'
import FormField from './FormField'

interface BookFormProps {
  initialBook?: Book
  onSave: (data: Omit<Book, 'id'>) => void
}

interface FormErrors {
  title?: string
  author?: string
  category?: string
  year?: string
}

function validate(title: string, author: string, category: string, year: string) {
  const errors: FormErrors = {}

  if (title.trim() === '') errors.title = 'Title is required'
  else if (title.trim().length < 2) errors.title = 'Title must be at least 2 characters'

  if (author.trim() === '') errors.author = 'Author is required'

  if (category.trim() === '') errors.category = 'Category is required'

  const yearNumber = Number(year)
  if (year.trim() === '') errors.year = 'Year is required'
  else if (!Number.isInteger(yearNumber) || yearNumber < 1000 || yearNumber > new Date().getFullYear()) {
    errors.year = 'Enter a valid year (1000 to this year)'
  }

  return errors
}

function BookForm({ initialBook, onSave }: BookFormProps) {
  const [title, setTitle] = useState(initialBook ? initialBook.title : '')
  const [author, setAuthor] = useState(initialBook ? initialBook.author : '')
  const [category, setCategory] = useState(initialBook ? initialBook.category : '')
  const [year, setYear] = useState(initialBook ? String(initialBook.year) : '')
  const [available, setAvailable] = useState(initialBook ? initialBook.available : true)
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const errors = validate(title, author, category, year)
  const hasErrors = Object.keys(errors).length > 0

  function touch(field: string) {
    setTouched({ ...touched, [field]: true })
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (hasErrors) return
    onSave({
      title: title.trim(),
      author: author.trim(),
      category: category.trim(),
      year: Number(year),
      available,
    })
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FormField id="title" label="Title" value={title}
        error={touched.title ? errors.title : undefined}
        onChange={setTitle} onBlur={() => touch('title')} />
      <FormField id="author" label="Author" value={author}
        error={touched.author ? errors.author : undefined}
        onChange={setAuthor} onBlur={() => touch('author')} />
      <FormField id="category" label="Category" value={category}
        error={touched.category ? errors.category : undefined}
        onChange={setCategory} onBlur={() => touch('category')} />
      <FormField id="year" label="Year" value={year}
        error={touched.year ? errors.year : undefined}
        onChange={setYear} onBlur={() => touch('year')} />

      <div className="form-field">
        <label htmlFor="available">
          <input id="available" type="checkbox" checked={available}
            onChange={(e) => setAvailable(e.target.checked)} />
          {' '}Available to borrow
        </label>
      </div>

      <button type="submit" disabled={hasErrors}>Save book</button>
    </form>
  )
}

export default BookForm