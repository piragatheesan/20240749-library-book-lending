import { Link, Outlet, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import Button from './Button'

function Layout() {
  const { token, logout } = useAuthStore()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <>
      <header>
        <nav>
          <Link to="/">Books</Link>
          {token && <Link to="/books/new">Add Book</Link>}
          {token
            ? <Button label="Logout" onClick={handleLogout} />
            : <Link to="/login">Login</Link>}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>

      <footer>
  <p>© 2026 Library Book Lending - 20240749</p>
</footer>
    </>
  )
}

export default Layout