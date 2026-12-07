import { MonitorCheck } from 'lucide-react';
import { Link } from 'react-router';
import { offerings } from './catalog.js';

export default function Ecosystem() {
  return (
    <section className="section ecosystem-section" id="explore" aria-labelledby="ecosystem-title">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-label">Explore FitForge</p>
            <h2 className="display-heading" id="ecosystem-title">Find your next step.</h2>
          </div>
        </div>
        <div className="ecosystem-grid">
          {offerings.map(({ id, name, path, image, imageAlt, summary }) => (
            <Link to={path} className={`ecosystem-card ecosystem-${id}`} key={id}>
              {image ? (
                <img src={`/images/${image}.webp`} alt={imageAlt} width="960" height="640" loading="lazy" />
              ) : (
                <div className="software-art" aria-hidden="true"><MonitorCheck strokeWidth={1.2} /></div>
              )}
              <div className="ecosystem-card-copy">
                <h3>{name}</h3>
                <p>{summary}</p>
                <span>Explore {name.toLowerCase()}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
