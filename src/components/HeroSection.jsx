import { ArrowRight, Phone, MapPin } from 'lucide-react';
import './HeroSection.css';

const stats = [
  { value: '8+', label: 'Years in the trade' },
  { value: '₹5–25 Cr', label: 'Annual turnover' },
  { value: '3', label: 'Core edible oils' },
  { value: 'GST', label: 'Registered business' },
];

const marquee = [
  'Palmolein Oil',
  'Sunflower Oil',
  'Groundnut Oil',
  'Coconut Oil',
  'Essential Oils',
  'Wholesale Supply',
  'Bulk Tins',
  'Retail Distribution',
];

const HeroSection = () => {
  return (
    <section id="home" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__grain" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__kicker reveal">
            <MapPin size={14} /> Wholesale edible oils · Nandigama, Andhra Pradesh
          </p>
          <h1 className="hero__title reveal" style={{ '--d': '0.08s' }}>
            Pure oil.
            <br />
            Steady supply.
            <br />
            <em>Lasting partnerships.</em>
          </h1>
          <p className="hero__sub reveal" style={{ '--d': '0.16s' }}>
            Vigneswara Oils And Enterprises supplies retailers, distributors and businesses across
            NTR district and beyond with trusted palmolein, sunflower and groundnut oils — on time, at fair
            wholesale prices.
          </p>
          <div className="hero__actions reveal" style={{ '--d': '0.24s' }}>
            <a href="#products" className="btn btn-gold">
              Explore Products <ArrowRight size={18} />
            </a>
            <a href="tel:+919848414764" className="btn btn-ghost-light">
              <Phone size={16} /> +91 98484 14764
            </a>
          </div>
        </div>

        <div className="hero__visual reveal" style={{ '--d': '0.2s' }}>
          <div className="hero__arch">
            <img src="/groundnut-oil.jpg" alt="Vinayaka double filtered groundnut oil tins" />
          </div>
          <div className="hero__card hero__card--a">
            <img src="/sunflower-oil.jpg" alt="Gold Drop refined sunflower oil tin" />
          </div>
          <div className="hero__badge">
            <svg viewBox="0 0 120 120" className="hero__badge-ring" aria-hidden="true">
              <defs>
                <path id="badgeCircle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text>
                <textPath href="#badgeCircle">TRUSTED SINCE 2018 · QUALITY OILS · </textPath>
              </text>
            </svg>
            <span className="hero__badge-core">
              8<sup>+</sup>
            </span>
          </div>
          <div className="hero__chip">
            <span className="hero__chip-dot" /> Bulk orders open
          </div>
        </div>
      </div>

      <div className="container">
        <dl className="hero__stats reveal" style={{ '--d': '0.3s' }}>
          {stats.map((s) => (
            <div key={s.label} className="hero__stat">
              <dt>{s.value}</dt>
              <dd>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="hero__marquee" aria-hidden="true">
        <div className="hero__marquee-track">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i}>
              {m}
              <svg width="14" height="18" viewBox="0 0 14 18">
                <path d="M7 0C10 4.5 14 8 14 11.5A7 7 0 0 1 0 11.5C0 8 4 4.5 7 0z" fill="currentColor" />
              </svg>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
