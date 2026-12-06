import { ArrowRight, PhoneCall } from 'lucide-react';
import './CollaborationsSection.css';

const partners = ['Retailers', 'Distributors', 'Suppliers', 'Organisations'];

const CollaborationsSection = () => {
  return (
    <section className="collab">
      <div className="container">
        <div className="collab__panel reveal">
          <svg className="collab__drops" viewBox="0 0 400 400" aria-hidden="true">
            <path d="M200 20C260 110 340 180 340 250A140 140 0 0 1 60 250C60 180 140 110 200 20z" />
            <path d="M200 90C240 150 290 195 290 245A90 90 0 0 1 110 245C110 195 160 150 200 90z" />
            <path d="M200 160C220 190 245 215 245 240A45 45 0 0 1 155 240C155 215 180 190 200 160z" />
          </svg>

          <div className="collab__copy">
            <p className="eyebrow">
              <span className="num">06</span> Partner with us
            </p>
            <h2 className="collab__title">
              Let's grow <em>together</em>.
            </h2>
            <p className="collab__text">
              We welcome collaborations and company tie-ups with businesses looking for a
              long-term, reliable supply partner.
            </p>
            <ul className="collab__who">
              {partners.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>

          <div className="collab__action">
            <span className="collab__small">For new collaborations &amp; tie-ups</span>
            <a href="tel:+919848414764" className="collab__phone">
              <PhoneCall size={26} />
              +91 98484 14764
            </a>
            <a href="#contact" className="btn btn-ink">
              Connect with us <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CollaborationsSection;
