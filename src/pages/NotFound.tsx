import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="section"><div className="container narrow">
      <p className="eyebrow">404</p>
      <h1>Page not found</h1>
      <p className="lead">That page does not exist.</p>
      <Link className="btn btn-primary" to="/">Back to home</Link>
    </div></section>
  )
}
