import { useState } from 'react';
import { CalendarDays, Check, Clock3, Dumbbell, Plus, Target, UsersRound } from 'lucide-react';
import { Link, useOutletContext } from 'react-router';
import { formatPrice, plans, terms } from '../../features/memberships/plans.js';
import NutritionPreview from '../../features/nutrition/NutritionPreview.jsx';
import Ecosystem from '../../features/offerings/Ecosystem.jsx';
import ExercisePreview from '../../features/workouts/ExercisePreview.jsx';
import { programs } from '../../features/workouts/programs.js';

const facilities = [
  {
    Icon: Dumbbell,
    name: 'Strength floor',
    description: 'Train with squat racks, barbells, dumbbells, and machines for a full-body session.',
  },
  {
    Icon: UsersRound,
    name: 'Coach-led classes',
    description: 'Follow a structured session with a coach who can adapt the work to your level.',
  },
  {
    Icon: Target,
    name: 'Personal coaching',
    description: 'Work one-on-one with a coach on lifting technique and a plan you can stick with.',
  },
];

const questions = [
  {
    question: 'Can I start if I’ve never been to a gym?',
    answer: 'Yes. Strength Training starts with the basics, and coaches can adapt group sessions to your experience. A trial is a good way to find your starting point.',
  },
  {
    question: 'What should I bring to my first session?',
    answer: 'Wear comfortable training clothes and clean athletic shoes. Bring a water bottle and a small towel.',
  },
  {
    question: 'Which memberships include classes?',
    answer: 'All Access and Personal Coaching include group conditioning and guided mobility. Open Gym gives you access to the training floor for independent workouts.',
  },
  {
    question: 'Can I train with a coach one-on-one?',
    answer: 'The Personal Coaching plan includes four individual sessions each month, plus a training plan and progress reviews.',
  },
];

const categories = ['All', ...new Set(programs.map(({ category }) => category))];

function Hero({ openTrial }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <img
        className="hero-image"
        src="/images/club.webp"
        alt="Strength gym with power racks, benches, and warm overhead lighting"
        width="1536"
        height="1024"
        fetchPriority="high"
      />
      <div className="container hero-inner">
        <div className="hero-content">
          <p className="section-label">FitForge Training Club</p>
          <h1 id="hero-title">Fitness for <em>every step.</em></h1>
          <p className="hero-description">
            Train at FitForge, learn to coach, or find the equipment and tools to build your own gym.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#explore">Explore FitForge</a>
            <button className="button button-secondary" onClick={() => openTrial()}>
              <CalendarDays size={19} aria-hidden="true" /> Book a free trial
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function FacilityStrip() {
  return (
    <div className="facility-strip">
      <ul className="container">
        {facilities.map(({ Icon, name }) => (
          <li key={name}><Icon size={22} aria-hidden="true" /> {name}</li>
        ))}
      </ul>
    </div>
  );
}

function Programs({ openProgram }) {
  const [category, setCategory] = useState('All');
  const visiblePrograms = programs.filter((program) => category === 'All' || program.category === category);

  return (
    <section className="section programs-section" id="programs" aria-labelledby="programs-title">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-label">Training programs</p>
            <h2 className="display-heading" id="programs-title">Find your way to train.</h2>
          </div>
          <div className="filters" role="group" aria-label="Filter programs by training type">
            {categories.map((value) => (
              <button type="button" key={value} aria-pressed={value === category} onClick={() => setCategory(value)}>
                {value}
              </button>
            ))}
          </div>
        </div>
        <div className="program-grid">
          {visiblePrograms.map((program) => (
            <article className="program-card" key={program.id}>
              <div className="program-picture">
                <img src={`/images/${program.id}.webp`} alt={program.imageAlt} width="800" height="533" loading="lazy" />
                <small className="program-duration"><Clock3 size={15} aria-hidden="true" /> {program.duration}</small>
              </div>
              <div className="program-card-body">
                <h3>{program.name}</h3>
                <p>{program.description}</p>
                <button className="text-button" onClick={() => openProgram(program)} aria-label={`View ${program.name} program`}>
                  View program
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Memberships({ openTrial }) {
  const [term, setTerm] = useState(terms[0]);

  return (
    <section className="section memberships-section" id="memberships" aria-labelledby="memberships-title">
      <div className="container">
        <div className="section-header">
          <div>
            <p className="section-label">Memberships</p>
            <h2 className="display-heading" id="memberships-title">Make training a habit.</h2>
          </div>
          <div className="filters term-filters" role="group" aria-label="Billing duration">
            {terms.map((option) => (
              <button type="button" key={option.id} aria-pressed={term.id === option.id} onClick={() => setTerm(option)}>
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <p className="pricing-caption">Sample pricing in INR, billed per selected term.</p>
        <div className="plans-grid">
          {plans.map((plan) => (
            <article className={`plan-card${plan.featured ? ' plan-featured' : ''}`} key={plan.name}>
              <div className="plan-name">
                <h3>{plan.name}</h3>
                {plan.featured && <span>Includes classes</span>}
              </div>
              <p>{plan.description}</p>
              <div className="plan-price">
                <strong>{formatPrice(plan.prices[term.id])}</strong>
                <span> / {term.unit}</span>
              </div>
              <ul>
                {plan.benefits.map((benefit) => <li key={benefit}><Check size={18} aria-hidden="true" /> {benefit}</li>)}
              </ul>
              <button
                className={`button ${plan.featured ? 'button-primary' : 'button-secondary'}`}
                onClick={() => openTrial({ plan: `${plan.name} · ${term.label}` })}
              >
                Try {plan.name}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const { openTrial, openProgram, openCallback } = useOutletContext();

  return (
    <>
      <Hero openTrial={openTrial} />
      <section className="section training-film-section" aria-labelledby="training-film-title">
        <div className="container training-film-layout">
          <figure className="training-film-player">
            <video
              controls
              playsInline
              preload="none"
              poster="/images/fitforge-training-film.webp"
              width="1280"
              height="720"
              aria-label="FitForge training film"
            >
              <source src="/videos/fitforge-training-film.mp4" type="video/mp4" />
              Your browser does not support video. <a href="/videos/fitforge-training-film.mp4">Download the FitForge training film.</a>
            </video>
            <figcaption>FitForge training film · 10 seconds</figcaption>
          </figure>
          <div className="training-film-copy">
            <p className="section-label">Inside FitForge</p>
            <h2 className="display-heading" id="training-film-title">Built for consistency.</h2>
            <p>See the strength and conditioning that make every training day count. Find a session that fits your level and goals.</p>
            <button className="button button-primary" type="button" onClick={() => openTrial()}>
              <CalendarDays size={19} aria-hidden="true" /> Book a free trial
            </button>
          </div>
        </div>
      </section>
      <Ecosystem />
      <div className="gym-offerings" id="gyms">
        <FacilityStrip />
        <Programs openProgram={openProgram} />
        <ExercisePreview />
        <Memberships openTrial={openTrial} />
      </div>
      <section className="section gym-section" id="gym" aria-labelledby="gym-title">
        <div className="container gym-layout">
          <div>
            <p className="section-label">The gym</p>
            <h2 className="display-heading" id="gym-title">A floor for every kind of training.</h2>
            <p>Build your week around solo lifts, coached sessions, or a mix of both.</p>
            <div className="gym-actions">
              <Link className="button button-primary" to="/appointments">Book an appointment</Link>
              <button className="button button-secondary" type="button" onClick={() => openCallback({ topic: 'gym' })}>
                Ask about a club near you
              </button>
            </div>
          </div>
          <ul className="gym-facilities">
            {facilities.map(({ Icon, name, description }) => (
              <li key={name}>
                <div className="facility-icon"><Icon size={23} aria-hidden="true" /></div>
                <div><h3>{name}</h3><p>{description}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <NutritionPreview />
      <section className="section community-section" aria-label="Community and franchise">
        <div className="container community-grid">
          <article className="community-card">
            <img src="/images/conditioning.webp" alt="Athlete training with battle ropes" width="800" height="533" loading="lazy" />
            <div>
              <p className="section-label">Community</p>
              <h2 className="display-heading">Train together.</h2>
              <p>Meet your coach and get a feel for group training with a conditioning session.</p>
              <button className="button button-secondary" type="button" onClick={() => openTrial({ program: programs.find(({ id }) => id === 'conditioning') })}>
                Try a group workout
              </button>
            </div>
          </article>
          <article className="community-card partner-card">
            <div>
              <p className="section-label">Franchise</p>
              <h2 className="display-heading">Open a FitForge club.</h2>
              <p>See what goes into planning the space, equipping the floor, and preparing your team.</p>
              <Link className="button button-primary" to="/franchise">Explore franchising</Link>
            </div>
          </article>
        </div>
      </section>
      <section className="section faq-section" id="faqs" aria-labelledby="faq-title">
        <div className="container faq-layout">
          <div>
            <p className="section-label">FAQs</p>
            <h2 className="display-heading" id="faq-title">Before your first rep.</h2>
          </div>
          <div className="faq-list">
            {questions.map(({ question, answer }) => (
              <details name="fitforge-faq" key={question}>
                <summary>{question}<Plus size={20} aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="trial-banner" aria-labelledby="trial-banner-title">
        <div className="container">
          <h2 className="display-heading" id="trial-banner-title">Your first session is free.</h2>
          <button className="button" onClick={() => openTrial()}>
            <CalendarDays size={19} aria-hidden="true" /> Book a free trial
          </button>
        </div>
      </section>
    </>
  );
}
