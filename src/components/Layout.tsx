import { Link, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <>
      <header>
        <nav>
          <Link to="/">Books</Link>
          <Link to="/books/new">Add Book</Link>
          <Link to="/login">Login</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default Layout