import { Building2, Scale, FileCheck2, Clock3, MapPin } from 'lucide-react';
import './AboutSection.css';

const facts = [
  { icon: Building2, label: 'Nature of business', value: 'Trader · Wholesaler · Distributor' },
  { icon: Scale, label: 'Legal status', value: 'Proprietorship' },
  { icon: FileCheck2, label: 'GST registration', value: 'February 2024' },
  { icon: Clock3, label: 'Experience', value: '8+ years' },
  { icon: MapPin, label: 'Location', value: 'Nandigama, NTR District, AP' },
];

const AboutSection = () => {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <div className="about__intro">
          <p className="eyebrow reveal">
            <span className="num">01</span> About us
          </p>
          <h2 className="display reveal" style={{ '--d': '0.06s' }}>
            A local distributor built on <em>trust</em>, one tin at a time.
          </h2>
          <div className="about__body reveal" style={{ '--d': '0.12s' }}>
            <p>
              <strong>Vigneswara Oils And Enterprises</strong> is a wholesale distributor based in
              Nandigama, Andhra Pradesh. We are committed to delivering quality products and
              dependable service while building long-term relationships with customers and business
              partners.
            </p>
            <p>
              Over more than eight years we have built a strong distribution network that keeps
              pricing competitive and supply consistent for every client across the region.
            </p>
          </div>

          <blockquote className="about__quote reveal" style={{ '--d': '0.18s' }}>
            <span aria-hidden="true">“</span>
            Quality you can taste, supply you can count on.
          </blockquote>
        </div>

        <aside className="about__card reveal" style={{ '--d': '0.1s' }}>
          <div className="about__card-head">
            <span>Business profile</span>
            <span className="about__card-tag">Verified</span>
          </div>
          <ul className="about__facts">
            {facts.map(({ icon: Icon, label, value }) => (
              <li key={label}>
                <span className="about__icon">
                  <Icon size={18} />
                </span>
                <span className="about__label">{label}</span>
                <span className="about__value">{value}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
};

export default AboutSection;
