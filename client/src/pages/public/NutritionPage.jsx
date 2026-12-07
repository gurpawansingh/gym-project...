import { Apple, Bean, Droplet, GlassWater, Leaf, Wheat } from 'lucide-react';
import MealIdeas from '../../features/nutrition/MealIdeas.jsx';

const nutrients = [
  {
    Icon: Bean,
    name: 'Protein',
    role: 'Helps build and repair muscle tissue.',
    foods: 'Dal, chickpeas, tofu, curd, eggs, and fish.',
  },
  {
    Icon: Wheat,
    name: 'Carbohydrates',
    role: 'Provide energy for training and help refill energy stores after exercise.',
    foods: 'Oats, rice, whole-wheat roti, potatoes, and fruit.',
  },
  {
    Icon: Droplet,
    name: 'Fats',
    role: 'Provide energy and help your body absorb some vitamins. Choose mostly unsaturated sources.',
    foods: 'Nuts, seeds, peanuts, and oils such as groundnut or sunflower oil.',
  },
  {
    Icon: Apple,
    name: 'Vitamins & minerals',
    role: 'Support everyday functions such as carrying oxygen, moving your muscles, and keeping bones healthy.',
    foods: 'Leafy greens, colourful vegetables, fruit, pulses, and milk or curd.',
  },
  {
    Icon: Leaf,
    name: 'Fibre',
    role: 'Supports digestion and helps you feel full after meals.',
    foods: 'Beans, lentils, oats, whole fruit, and vegetables.',
  },
  {
    Icon: GlassWater,
    name: 'Hydration',
    role: 'Drink water regularly through the day, keep it handy during workouts, and replace fluids after sweating.',
    foods: 'Water is a simple first choice.',
  },
];

export default function NutritionPage() {
  return (
    <>
      <section className="offering-hero" aria-labelledby="nutrition-title">
        <div className="container offering-hero-layout">
          <div className="offering-hero-copy">
            <p className="section-label">Gym nutrition</p>
            <h1 className="display-heading text-balance" id="nutrition-title">Eat well. Train well.</h1>
            <p>Build balanced meals with familiar foods. Learn what fuels a workout, what supports recovery, and what to put on your plate throughout the week.</p>
            <div className="nutrition-actions">
              <a className="button button-primary" href="#meal-ideas">Explore meal ideas</a>
              <a className="button button-secondary" href="#nutrients">Nutrient guide</a>
            </div>
          </div>
          <img className="offering-hero-image" src="/images/nutrition.webp" alt="Dal, whole-wheat roti, greens, salad, curd, and water" width="1200" height="800" fetchPriority="high" />
        </div>
      </section>
      <section className="section nutrition-guide" id="nutrients" aria-labelledby="nutrients-title">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="section-label">Nutrients & hydration</p>
              <h2 className="display-heading" id="nutrients-title">What your body needs.</h2>
            </div>
          </div>
          <div className="offering-items">
            {nutrients.map(({ Icon, name, role, foods }) => (
              <article className="offering-item nutrient-card" key={name}>
                <Icon size={26} aria-hidden="true" />
                <h3>{name}</h3>
                <p>{role}</p>
                <p className="nutrient-foods">{foods}</p>
              </article>
            ))}
          </div>
          <ul className="nutrition-sources" aria-label="Balanced eating references">
            <li><a href="https://www.nin.res.in/dietaryguidelines/pdfjs/locale/DGI24thJune2024fin.pdf#page=18">ICMR–NIN Dietary Guidelines for Indians</a></li>
            <li><a href="https://www.who.int/en/news-room/fact-sheets/detail/healthy-diet">WHO Healthy Diet</a></li>
          </ul>
        </div>
      </section>
      <MealIdeas />
    </>
  );
}
