import { Link, Outlet } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

function Layout() {
  const { token, logout } = useAuthStore()

  return (
    <>
      <header>
        <nav>
          <Link to="/">Books</Link>
          {token && <Link to="/books/new">Add Book</Link>}
          {token
            ? <button type="button" onClick={logout}>Logout</button>
            : <Link to="/login">Login</Link>}
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default Layout