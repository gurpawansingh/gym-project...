import { useState } from 'react';
import { mealGroups } from './mealIdeas.js';

export default function MealIdeas() {
  const [group, setGroup] = useState(mealGroups[0]);
  const [vegetarianOnly, setVegetarianOnly] = useState(false);
  const meals = vegetarianOnly
    ? group.meals.filter(({ diet }) => diet === 'Vegetarian' || diet === 'Plant-based')
    : group.meals;

  return (
    <section className="section nutrition-meals" id="meal-ideas" aria-labelledby="meal-ideas-title">
      <div className="container">
        <p className="section-label">Healthy food ideas</p>
        <h2 className="display-heading" id="meal-ideas-title">What to eat around training.</h2>
        <div className="meal-controls">
          <div className="filters" role="group" aria-label="Meal timing">
            {mealGroups.map((option) => (
              <button type="button" key={option.id} aria-pressed={option.id === group.id} onClick={() => setGroup(option)}>
                {option.label}
              </button>
            ))}
          </div>
          <label className="meal-diet-filter">
            <input type="checkbox" checked={vegetarianOnly} onChange={(event) => setVegetarianOnly(event.target.checked)} />
            Vegetarian only
          </label>
        </div>
        <p className="sr-only" role="status">{meals.length} meal ideas shown.</p>
        <div className="meal-layout">
          <img src={`/images/${group.image}.webp`} alt={group.imageAlt} width="960" height="640" loading="lazy" />
          <div className="meal-content">
            <h3>{group.label}</h3>
            <p>{group.description}</p>
            <ul className="meal-list">
              {meals.map(({ name, diet, description }) => (
                <li className="meal-card" key={name}>
                  <div>
                    <h4>{name}</h4>
                    <span>{diet}</span>
                  </div>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="nutrition-sources">
          <a href="https://pubmed.ncbi.nlm.nih.gov/28919842/">ISSN guidance on nutrient timing</a>
        </p>
      </div>
    </section>
  );
}
