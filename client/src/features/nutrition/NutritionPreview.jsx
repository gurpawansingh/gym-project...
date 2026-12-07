import { Link } from 'react-router';

export default function NutritionPreview() {
  return (
    <section className="section nutrition-preview" id="nutrition" aria-labelledby="nutrition-preview-title">
      <div className="container nutrition-preview-layout">
        <img
          src="/images/nutrition.webp"
          alt="Home-cooked meal with dal, roti, vegetables, salad, and curd"
          width="1200"
          height="800"
          loading="lazy"
        />
        <div>
          <p className="section-label">Nutrition</p>
          <h2 className="display-heading" id="nutrition-preview-title">Eat well. Train well.</h2>
          <p>Get to know the nutrients that support training and find simple meal ideas using everyday foods.</p>
          <Link className="button button-primary" to="/nutrition">Explore nutrition</Link>
        </div>
      </div>
    </section>
  );
}
