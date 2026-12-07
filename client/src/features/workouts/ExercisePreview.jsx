import { Play } from 'lucide-react';
import { Link } from 'react-router';

export default function ExercisePreview() {
  return (
    <section className="exercise-preview" aria-labelledby="exercise-preview-title">
      <div className="container exercise-preview-layout">
        <img src="/images/exercise-demo.webp" alt="" width="1280" height="720" loading="lazy" />
        <div>
          <p className="section-label">Exercise library</p>
          <h2 className="display-heading" id="exercise-preview-title">Practise the basics.</h2>
          <p>Watch three bodyweight movements and browse step-by-step guides for six exercises.</p>
          <Link className="button button-primary" to="/exercises">
            <Play size={18} aria-hidden="true" /> Watch and explore
          </Link>
        </div>
      </div>
    </section>
  );
}
