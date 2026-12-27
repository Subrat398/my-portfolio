import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section project-detail">
      <div className="container">
        <div className="glass-card not-found-card">
          <span className="project-card__category">404</span>
          <h1>Page not found</h1>
          <p>
            The page you requested does not exist. Return to the portfolio home page to explore projects, skills, and contact details.
          </p>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
