import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <div className="container section not-found">
      <h1 className="display-heading">Page not found</h1>
      <Link className="button button-primary" to="/">
        Back to FitForge
      </Link>
    </div>
  );
}
