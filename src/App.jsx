import { useState } from 'react';
import {
  BrowserRouter,
  Link,
  NavLink,
  Route,
  Routes,
  useParams,
} from 'react-router-dom';
import { AIRCRAFT } from './aircraft.js';
import { FleetProvider, useFleet } from './store.jsx';
import heroPhoto from './assets/Aestetic_long_shot_hero_(largest).jpg';
import entryPhoto from './assets/plane_entery_door.jpg';
import cabinPhoto from './assets/plane_interior_hero_section.jpg';
import inventoryPhoto from './assets/plane_inventory_image_addition_image.jpg';
import landingPhoto from './assets/plane_landing_hero_section.jpg';
import closingPhoto from './assets/image for end.jpg';
import brandLogo from './assets/logo-brand.png';

function Header() {
  const { shortlist } = useFleet();

  return (
    <header className="site-header">
      <Link className="wordmark" to="/" aria-label="Blue Wing home">
        <img className="brand-mark" src={brandLogo} alt="" />
        <span>BLUE WING</span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end>Browse aircraft</NavLink>
        <NavLink className="enquiry-link" to="/cart">
          Plan a trip <span>{shortlist.length}</span>
        </NavLink>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">PRIVATE CHARTER</p>
        <h1 id="hero-title">Choose a jet. Travel your way.</h1>
        <p className="hero-description">
          Compare private aircraft, save your favourites, and add your route to plan a charter.
        </p>
      </div>
      <div className="hero-visual">
        <img className="hero-image" src={heroPhoto} alt="Close view of a private jet engine and fuselage" fetchPriority="high" />
      </div>
    </section>
  );
}

function FleetCard({ jet, selected, onSelect }) {
  return (
    <article className="jet-card">
      <Link className="jet-photo-frame" to={`/product/${jet.id}`}>
        {jet.imageUrl ? (
          <img className="jet-photo" src={jet.imageUrl} alt={jet.imageAlt} />
        ) : (
          <span className="photo-placeholder photo-placeholder-card">Aircraft image unavailable</span>
        )}
      </Link>
      <div className="jet-card-heading">
        <div>
          <p className="jet-category">{jet.category}</p>
          <Link className="jet-name" to={`/product/${jet.id}`}>{jet.name}</Link>
        </div>
        <button
          className={`shortlist-button${selected ? ' is-selected' : ''}`}
          type="button"
          aria-pressed={selected}
          onClick={() => onSelect(jet.id)}
        >
          {selected ? 'Added to plan' : 'Add to trip plan'}
        </button>
      </div>
      <p className="jet-description">{jet.description}</p>
    </article>
  );
}

function FleetSection() {
  const [searchText, setSearchText] = useState('');
  const [category, setCategory] = useState('all');
  const { aircraft, shortlist, addToShortlist, removeFromShortlist } = useFleet();
  const categories = ['all', ...new Set(AIRCRAFT.map((jet) => jet.category))];
  const normalizedSearch = searchText.trim().toLowerCase();
  const visibleAircraft = aircraft.filter((jet) => {
    const matchesSearch = `${jet.name} ${jet.category} ${jet.description}`.toLowerCase().includes(normalizedSearch);
    const matchesCategory = category === 'all' || jet.category === category;
    return matchesSearch && matchesCategory;
  });
  function toggleShortlist(jetId) {
    if (shortlist.includes(jetId)) {
      removeFromShortlist(jetId);
      return;
    }

    addToShortlist(jetId);
  }

  return (
    <section className="fleet-section" id="fleet">
      <div className="fleet-intro">
        <h2>Find the right jet for your trip.</h2>
        <p>Compare the fleet, then save the aircraft you want to consider.</p>
      </div>
      <div className="fleet-gallery">
        <form className="fleet-controls" onSubmit={(event) => event.preventDefault()}>
          <label className="search-field">
            <span className="visually-hidden">Search aircraft</span>
            <input
              type="search"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              placeholder="Find an aircraft"
            />
          </label>
          <label className="select-field">
            <span className="visually-hidden">Filter aircraft category</span>
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              {categories.map((entry) => (
                <option key={entry} value={entry}>{entry === 'all' ? 'All aircraft' : entry}</option>
              ))}
            </select>
          </label>
        </form>
        {visibleAircraft.length === 0 && (
          <p className="empty-copy">No aircraft match yet. Try another model or type.</p>
        )}
        {visibleAircraft.length > 0 && (
          <div className="jet-grid">
            {visibleAircraft.map((jet) => (
              <FleetCard
                key={jet.id}
                jet={jet}
                selected={shortlist.includes(jet.id)}
                onSelect={toggleShortlist}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

const EXPERIENCE_PHOTOS = [
  { src: entryPhoto, alt: 'Private jet steps open for boarding', caption: 'Step aboard' },
  { src: cabinPhoto, alt: 'Spacious private jet cabin ready for passengers', caption: 'Settle into the cabin' },
  { src: inventoryPhoto, alt: 'Private jet viewed from above', caption: 'Preview your aircraft' },
  { src: landingPhoto, alt: 'Private jet approaching a runway in the mountains', caption: 'Choose your destination' },
];

function ExperienceGallery() {
  return (
    <section className="experience-section">
      <div className="experience-heading">
        <h2>See the journey before you go.</h2>
        <p>Explore the aircraft, step aboard, and plan your route.</p>
      </div>
      <div className="experience-grid">
        {EXPERIENCE_PHOTOS.map((photo) => (
          <figure className="experience-card" key={photo.caption}>
            <img className="experience-photo" src={photo.src} alt={photo.alt} />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

const ENQUIRY_STEPS = [
  {
    title: 'Choose your aircraft',
    body: 'Compare the fleet and add the aircraft you want to consider.',
  },
  {
    title: 'Add your route',
    body: 'Enter your departure, destination, and preferred date to shape your trip plan.',
  },
  {
    title: 'Review your plan',
    body: 'Keep your selected aircraft together while you compare your options.',
  },
];

function EnquiryGuide() {
  const [openStep, setOpenStep] = useState(0);

  return (
    <section className="guide-section">
      <div className="guide-heading">
        <h2>Plan your next trip.</h2>
        <p>Choose a jet, add your route, and save your trip details.</p>
      </div>
      <div className="guide-accordion">
        {ENQUIRY_STEPS.map((step, index) => {
          const isOpen = openStep === index;
          return (
            <article className={`guide-panel${isOpen ? ' is-open' : ''}`} key={step.title}>
              <button
                className="guide-trigger"
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenStep(isOpen ? -1 : index)}
              >
                <span>{step.title}</span>
                <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
              {isOpen && <p className="guide-body">{step.body}</p>}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <FleetSection />
      <ExperienceGallery />
      <EnquiryGuide />
      <section className="closing-cta">
        <div>
          <h2>Ready to plan your trip?</h2>
          <p>Save the aircraft that fit, then add your route and travel date.</p>
        </div>
        <img className="closing-cta-photo" src={closingPhoto} alt="Private jet cabin window and seating" />
        <Link className="button button-light" to="/cart">Build your trip plan</Link>
      </section>
    </>
  );
}

function AircraftPage() {
  const { id } = useParams();
  const { aircraft, shortlist, addToShortlist, removeFromShortlist } = useFleet();
  const jet = aircraft.find((entry) => entry.id === id);
  const selected = shortlist.includes(id);

  if (!jet) {
    return (
      <section className="empty-state">
        <h1>Aircraft not found.</h1>
        <Link className="button button-primary" to="/">Browse aircraft</Link>
      </section>
    );
  }

  function toggleSelection() {
    if (selected) {
      removeFromShortlist(jet.id);
    } else {
      addToShortlist(jet.id);
    }
  }

  return (
    <section className="aircraft-detail">
      <div className="detail-visual">
        {jet.imageUrl ? (
          <img src={jet.imageUrl} alt={jet.imageAlt} />
        ) : (
          <div className="photo-placeholder photo-placeholder-detail">Aircraft image unavailable</div>
        )}
      </div>
      <div className="detail-copy">
        <Link className="back-link" to="/">Browse all aircraft</Link>
        <p className="jet-category">{jet.category}</p>
        <h1>{jet.name}</h1>
        <p className="detail-description">{jet.description}</p>
        <button className="button button-primary detail-button" type="button" onClick={toggleSelection}>
          {selected ? 'Remove from trip plan' : 'Add to trip plan'}
        </button>
      </div>
    </section>
  );
}

function EnquiryPage() {
  const { aircraft, shortlist, removeFromShortlist } = useFleet();
  const [tripDetails, setTripDetails] = useState({ name: '', email: '', departure: '', destination: '', date: '' });
  const [saved, setSaved] = useState(false);
  const selectedAircraft = shortlist
    .map((id) => aircraft.find((jet) => jet.id === id))
    .filter(Boolean);

  function updateField(event) {
    const { name, value } = event.target;
    setTripDetails((current) => ({ ...current, [name]: value }));
    setSaved(false);
  }

  function saveTripDetails(event) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <section className="enquiry-page">
      <div className="enquiry-heading">
        <h1>Build your trip plan.</h1>
        <p>Choose your aircraft, then add a route and travel date to plan your charter.</p>
      </div>
      {selectedAircraft.length === 0 ? (
        <div className="empty-state enquiry-empty">
          <h2>Choose a jet to get started.</h2>
          <p>Compare the fleet and add an aircraft to your trip plan.</p>
          <Link className="button button-primary" to="/">Browse aircraft</Link>
        </div>
      ) : (
        <div className="enquiry-layout">
          <div className="shortlist-list">
            {selectedAircraft.map((jet) => (
              <article className="shortlist-item" key={jet.id}>
                <Link className="shortlist-image" to={`/product/${jet.id}`}>
                  {jet.imageUrl && <img src={jet.imageUrl} alt={jet.imageAlt} />}
                </Link>
                <div className="shortlist-copy">
                  <p className="jet-category">{jet.category}</p>
                  <Link className="jet-name" to={`/product/${jet.id}`}>{jet.name}</Link>
                  <button className="text-link" type="button" onClick={() => removeFromShortlist(jet.id)}>
                    Remove from plan
                  </button>
                </div>
              </article>
            ))}
          </div>
          <form className="trip-form" onSubmit={saveTripDetails}>
            <h2>Add your trip details</h2>
            <label>
              Your name
              <input name="name" autoComplete="name" value={tripDetails.name} onChange={updateField} required />
            </label>
            <label>
              Email address
              <input name="email" type="email" autoComplete="email" value={tripDetails.email} onChange={updateField} required />
            </label>
            <div className="route-fields">
              <label>
                From
                <input name="departure" value={tripDetails.departure} onChange={updateField} placeholder="Enter a city or airport" required />
              </label>
              <label>
                To
                <input name="destination" value={tripDetails.destination} onChange={updateField} placeholder="Enter a city or airport" required />
              </label>
            </div>
            <label>
              Preferred travel date
              <input name="date" type="date" value={tripDetails.date} onChange={updateField} required />
            </label>
            <button className="button button-primary" type="submit">Save trip details</button>
            {saved && <p className="save-status" role="status">Trip details saved.</p>}
          </form>
        </div>
      )}
    </section>
  );
}

function NotFoundPage() {
  return (
    <section className="empty-state">
        <h1>Let’s get you back to the fleet.</h1>
      <Link className="button button-primary" to="/">Browse aircraft</Link>
    </section>
  );
}

function AppFrame() {
  return (
    <div className="app-shell">
      <Header />
      <main className="page-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<AircraftPage />} />
          <Route path="/cart" element={<EnquiryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <Link className="wordmark" to="/" aria-label="Blue Wing home">
          <img className="brand-mark" src={brandLogo} alt="" />
          <span>BLUE WING</span>
        </Link>
        <p>Choose a jet. Plan your route.</p>
        <Link to="/cart">Continue your trip plan</Link>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <FleetProvider>
      <BrowserRouter>
        <AppFrame />
      </BrowserRouter>
    </FleetProvider>
  );
}
