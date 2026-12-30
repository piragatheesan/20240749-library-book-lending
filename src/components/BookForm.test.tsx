import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BookForm from './BookForm'

test('shows an error and disables Save when the title is empty', async () => {
  const user = userEvent.setup()
  render(<BookForm onSave={() => {}} />)

  await user.click(screen.getByLabelText('Title'))
  await user.tab()

  expect(screen.getByText('Title is required')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Save book' })).toBeDisabled()
})