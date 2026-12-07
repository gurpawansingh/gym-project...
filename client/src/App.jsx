import { Route, Routes } from 'react-router';
import { offeringPages } from './features/offerings/catalog.js';
import PublicLayout from './layouts/PublicLayout.jsx';
import AppointmentsPage from './pages/public/AppointmentsPage.jsx';
import ExercisesPage from './pages/public/ExercisesPage.jsx';
import HomePage from './pages/public/HomePage.jsx';
import NotFoundPage from './pages/public/NotFoundPage.jsx';
import NutritionPage from './pages/public/NutritionPage.jsx';
import OfferingPage from './pages/public/OfferingPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/appointments" element={<AppointmentsPage />} />
        <Route path="/exercises" element={<ExercisesPage />} />
        <Route path="/nutrition" element={<NutritionPage />} />
        {offeringPages.map((offering) => (
          <Route key={offering.id} path={offering.path} element={<OfferingPage key={offering.id} offering={offering} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
