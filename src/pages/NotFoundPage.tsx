import { Link } from 'react-router-dom'
import PageTitle from '../components/PageTitle'

function NotFoundPage() {
  return (
    <section className="not-found">
      <PageTitle text="Page not found" />
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Back to books</Link>
    </section>
  )
}

export default NotFoundPage