import { useState } from 'react';
import { Building2, ClipboardCheck, DraftingCompass, MonitorCheck } from 'lucide-react';
import { Link, useOutletContext } from 'react-router';
import SoftwarePreview from '../../features/offerings/SoftwarePreview.jsx';

const franchiseSteps = [
  { Icon: Building2, title: 'Choose a site', description: 'Discuss the neighbourhood, floor area, and the people you want the club to serve.' },
  { Icon: DraftingCompass, title: 'Plan the floor', description: 'Set out zones for lifting, conditioning, and coaching. Work through equipment and staffing needs.' },
  { Icon: ClipboardCheck, title: 'Prepare to open', description: 'Plan the team’s training, membership setup, and first week of classes.' },
];

function OfferingCatalog({ offering, openCallback }) {
  const [category, setCategory] = useState(offering.categories[0]);

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="display-heading">{offering.itemsTitle}</h2>
          <div className="filters" role="group" aria-label={`${offering.name} categories`}>
            {offering.categories.map((option) => (
              <button key={option.name} type="button" aria-pressed={category.name === option.name} onClick={() => setCategory(option)}>
                {option.name}
              </button>
            ))}
          </div>
        </div>
        {offering.id === 'apparel' && <p className="offering-section-note">Sample styles and sizing.</p>}
        <div className="offering-items">
          {category.items.map((item) => (
            <article className="offering-item" key={item.name}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <button className="text-button" type="button" onClick={() => openCallback({ topic: offering.id, interest: item.name })}>
                Ask about {item.name.toLowerCase()}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FranchiseSteps() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="display-heading">From site to opening day.</h2>
        </div>
        <div className="offering-items">
          {franchiseSteps.map(({ Icon, title, description }) => (
            <article className="offering-item" key={title}>
              <Icon size={27} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function OfferingPage({ offering }) {
  const { openCallback } = useOutletContext();
  const enquire = () => openCallback({ topic: offering.id });

  return (
    <>
      <section className="offering-hero" aria-labelledby="offering-title">
        <div className="container offering-hero-layout">
          <div className="offering-hero-copy">
            <Link className="offering-back" to="/#explore">All FitForge offerings</Link>
            <p className="section-label">{offering.name}</p>
            <h1 className="display-heading" id="offering-title">{offering.title}</h1>
            <p>{offering.description}</p>
            <button type="button" className="button button-primary" onClick={enquire}>{offering.action}</button>
          </div>
          {offering.image ? (
            <img className="offering-hero-image" src={`/images/${offering.image}.webp`} alt={offering.imageAlt} width="960" height="640" fetchPriority="high" />
          ) : (
            <div className="offering-hero-image software-hero-art" aria-hidden="true"><MonitorCheck strokeWidth={1.1} /></div>
          )}
        </div>
      </section>
      {offering.categories && <OfferingCatalog offering={offering} openCallback={openCallback} />}
      {offering.id === 'software' && <SoftwarePreview />}
      {offering.id === 'franchise' && <FranchiseSteps />}
      <section className="trial-banner" aria-labelledby="offering-enquiry-title">
        <div className="container">
          <h2 className="display-heading" id="offering-enquiry-title">Talk through your plans.</h2>
          <button type="button" className="button" onClick={enquire}>Get a callback</button>
        </div>
      </section>
    </>
  );
}
