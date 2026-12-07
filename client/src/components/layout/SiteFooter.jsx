import { Dumbbell, Leaf, Mail, MapPin, MessageSquare, Phone, Smartphone } from 'lucide-react';
import { Link } from 'react-router';
import { franchise, offerings } from '../../features/offerings/catalog.js';
import Brand from './Brand.jsx';

const businessLinks = [...offerings.filter(({ id }) => id !== 'gym'), franchise];
const trainingLinks = [
  ['Find a gym near you', '/#gym'],
  ['Book an appointment', '/appointments'],
  ['Training programs', '/#programs'],
  ['Memberships', '/#memberships'],
  ['FAQs', '/#faqs'],
];

function httpsLink(value) {
  if (!value) return undefined;
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' ? url.href : undefined;
  } catch {
    return undefined;
  }
}

const contact = {
  address: import.meta.env.VITE_FITFORGE_OFFICE_ADDRESS?.trim(),
  map: httpsLink(import.meta.env.VITE_FITFORGE_OFFICE_MAP_URL),
  email: import.meta.env.VITE_FITFORGE_CONTACT_EMAIL?.trim(),
  phone: import.meta.env.VITE_FITFORGE_CONTACT_PHONE?.trim(),
  founder: httpsLink(import.meta.env.VITE_FITFORGE_FOUNDER_URL),
};

const appLinks = [
  ['Google Play', httpsLink(import.meta.env.VITE_FITFORGE_GOOGLE_PLAY_URL)],
  ['App Store', httpsLink(import.meta.env.VITE_FITFORGE_APP_STORE_URL)],
].filter(([, url]) => url);

function FooterContact({ openCallback }) {
  return (
    <section aria-labelledby="footer-contact-title">
      <h2 id="footer-contact-title">Reach us</h2>
      <ul className="footer-contact-list">
        {(contact.address || contact.map) && (
          <li>
            <MapPin size={18} aria-hidden="true" />
            <div>
              <strong>Head office</strong>
              {contact.map ? <a href={contact.map}>{contact.address || 'Get directions'}</a> : <span>{contact.address}</span>}
            </div>
          </li>
        )}
        {contact.email && (
          <li>
            <Mail size={18} aria-hidden="true" />
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </li>
        )}
        {contact.phone && (
          <li>
            <Phone size={18} aria-hidden="true" />
            <a href={`tel:${contact.phone.replace(/[\s().-]/g, '')}`}>{contact.phone}</a>
          </li>
        )}
      </ul>
      <p className="footer-contact-note">Ask about a gym visit, membership, or business enquiry.</p>
      <button className="button button-secondary button-small" type="button" onClick={() => openCallback()}>
        <MessageSquare size={16} aria-hidden="true" /> Request a callback
      </button>
    </section>
  );
}

export default function SiteFooter({ openCallback }) {
  return (
    <footer className="site-footer" id="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Brand />
            <p>FitForge brings gym training, coach education, equipment, software, and apparel together.</p>
          </div>
          <nav aria-labelledby="footer-business-title">
            <h2 id="footer-business-title">Explore FitForge</h2>
            <ul className="footer-links">
              {businessLinks.map(({ id, name, path }) => <li key={id}><Link to={path}>{name}</Link></li>)}
            </ul>
          </nav>
          <nav aria-labelledby="footer-club-title">
            <h2 id="footer-club-title">Visit & train</h2>
            <ul className="footer-links">
              {trainingLinks.map(([label, path]) => <li key={path}><Link to={path}>{label}</Link></li>)}
              <li>
                <button type="button" onClick={() => openCallback({ topic: 'careers' })}>Careers</button>
              </li>
              {contact.founder && <li><a href={contact.founder}>Connect with the founder</a></li>}
            </ul>
          </nav>
          <FooterContact openCallback={openCallback} />
          <nav aria-labelledby="footer-mobile-title" className="footer-mobile">
            <h2 id="footer-mobile-title">FitForge on mobile</h2>
            {appLinks.map(([store, url]) => (
              <a className="footer-mobile-link" href={url} key={store}>
                <Smartphone size={19} aria-hidden="true" /> {store}
              </a>
            ))}
            <Link className="footer-mobile-link" to="/exercises">
              <Dumbbell size={19} aria-hidden="true" /> Exercise videos
            </Link>
            <Link className="footer-mobile-link" to="/nutrition">
              <Leaf size={19} aria-hidden="true" /> Nutrition guide
            </Link>
          </nav>
        </div>
        <small className="footer-copyright">&copy; {new Date().getFullYear()} FitForge Training Club</small>
      </div>
    </footer>
  );
}
