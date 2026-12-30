import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import { useAuthStore } from '../store/authStore'

test('sends a logged-out user to the login page', () => {
  useAuthStore.setState({ token: null })

  render(
    <MemoryRouter initialEntries={['/books/new']}>
      <Routes>
        <Route path="/login" element={<p>Login page</p>} />
        <Route element={<ProtectedRoute />}>
          <Route path="/books/new" element={<p>Secret page</p>} />
        </Route>
      </Routes>
    </MemoryRouter>,
  )

  expect(screen.getByText('Login page')).toBeInTheDocument()
})