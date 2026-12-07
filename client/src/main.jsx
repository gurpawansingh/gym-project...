import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/barlow-condensed/latin-800.css';
import '@fontsource-variable/inter';
import App from './App.jsx';
import './styles/index.css';
import './styles/offerings.css';
import './styles/nutrition.css';
import './styles/exercises.css';
import './styles/footer.css';
import './features/chatbot/chatWidget.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
