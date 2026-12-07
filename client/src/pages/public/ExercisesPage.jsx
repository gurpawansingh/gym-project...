import { useRef, useState } from 'react';
import { Play, Plus } from 'lucide-react';
import { exercises, exercisesWithVideo } from '../../features/workouts/exercises.js';

const categories = ['All', ...new Set(exercises.map(({ category }) => category))];

function ExerciseCard({ exercise, playDemo }) {
  return (
    <article className="offering-item exercise-card" aria-labelledby={exercise.id}>
      <p className="exercise-category">{exercise.category}</p>
      <h3 id={exercise.id}>{exercise.name}</h3>
      <dl>
        <div><dt>Focus</dt><dd>{exercise.focus}</dd></div>
        <div><dt>Equipment</dt><dd>{exercise.equipment}</dd></div>
      </dl>
      <details className="exercise-instructions">
        <summary>How to do it <Plus size={18} aria-hidden="true" /></summary>
        <ol>{exercise.steps.map((step) => <li key={step}>{step}</li>)}</ol>
        <a href={exercise.source}>{exercise.sourceName}</a>
      </details>
      {exercise.demoStart !== undefined && (
        <button className="text-button exercise-watch" type="button" onClick={() => playDemo(exercise.demoStart)} aria-label={`Watch the ${exercise.name} demonstration`}>
          <Play size={16} aria-hidden="true" /> Watch demo
        </button>
      )}
    </article>
  );
}

export default function ExercisesPage() {
  const player = useRef(null);
  const [category, setCategory] = useState('All');
  const visible = exercises.filter((exercise) => category === 'All' || exercise.category === category);

  function playDemo(start) {
    const video = player.current;
    video.scrollIntoView({ block: 'nearest' });
    video.currentTime = start;
    video.play().catch(() => {
      video.focus();
    });
  }

  return (
    <>
      <section className="offering-hero exercise-hero" aria-labelledby="exercises-title">
        <div className="container offering-hero-layout">
          <div className="offering-hero-copy">
            <p className="section-label">Exercise library</p>
            <h1 className="display-heading text-balance" id="exercises-title">Practise the basics.</h1>
            <p>See how each movement works, then use the written steps to check your setup, range of motion, and pace.</p>
            <a className="button button-primary" href="#exercise-guides">Browse exercises</a>
          </div>
          <figure className="exercise-player" id="exercise-demo">
            <video ref={player} controls playsInline preload="metadata" poster="/images/exercise-demo.webp" aria-label="Bodyweight basics exercise demonstration">
              <source src="/videos/fitforge-bodyweight-basics.mp4" type="video/mp4" />
              Download the <a href="/videos/fitforge-bodyweight-basics.mp4">bodyweight basics video</a>.
            </video>
            <figcaption>21-second illustrated demo with on-screen cues.</figcaption>
            <div className="exercise-chapters" role="group" aria-label="Jump to a video chapter">
              {exercisesWithVideo.map(({ id, name, demoStart }) => (
                <button key={id} type="button" onClick={() => playDemo(demoStart)}>
                  <span>0:{String(demoStart).padStart(2, '0')}</span> {name}
                </button>
              ))}
            </div>
          </figure>
        </div>
      </section>
      <section className="section" id="exercise-guides" aria-labelledby="exercise-guides-title">
        <div className="container">
          <div className="section-header">
            <h2 className="display-heading" id="exercise-guides-title">Explore the exercises.</h2>
            <div className="filters" role="group" aria-label="Filter exercises by focus">
              {categories.map((value) => (
                <button type="button" key={value} aria-pressed={value === category} onClick={() => setCategory(value)}>
                  {value}
                </button>
              ))}
            </div>
          </div>
          <p className="sr-only" role="status">{visible.length} exercises shown.</p>
          <div className="offering-items">
            {visible.map((exercise) => <ExerciseCard exercise={exercise} playDemo={playDemo} key={exercise.id} />)}
          </div>
        </div>
      </section>
    </>
  );
}
