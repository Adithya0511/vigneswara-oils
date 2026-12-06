import { MapPin, Phone, Mail, Navigation, MessageCircle, ArrowUpRight } from 'lucide-react';
import './ContactSection.css';

const LAT_LNG = '16.775468826293945,80.28704833984375';
const MAP_URL = `https://www.google.com/maps?q=${LAT_LNG}&z=17&hl=en`;
const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${LAT_LNG}`;
const EMBED_URL = `https://maps.google.com/maps?q=${LAT_LNG}&z=17&hl=en&output=embed`;

const ContactSection = () => {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow reveal">
              <span className="num">07</span> Contact
            </p>
            <h2 className="display reveal" style={{ '--d': '0.06s' }}>
              Talk to us about <em>your next order</em>.
            </h2>
          </div>
          <p className="lead reveal" style={{ '--d': '0.12s' }}>
            Call, message or drop by — we're happy to answer questions, share prices and help you
            plan regular supply.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__info reveal">
            <a href="tel:+919848414764" className="contact__row">
              <span className="contact__icon"><Phone size={20} /></span>
              <span>
                <small>Phone</small>
                <strong>+91 98484 14764</strong>
              </span>
              <ArrowUpRight className="contact__go" size={20} />
            </a>
            <a href="mailto:info@vigneswaraoils.com" className="contact__row">
              <span className="contact__icon"><Mail size={20} /></span>
              <span>
                <small>Email</small>
                <strong>info@vigneswaraoils.com</strong>
              </span>
              <ArrowUpRight className="contact__go" size={20} />
            </a>
            <a
              href={MAP_URL}
              target="_blank"
              rel="noreferrer"
              className="contact__row"
            >
              <span className="contact__icon"><MapPin size={20} /></span>
              <span>
                <small>Visit us</small>
                <strong>
                  16-122, Ground Floor, Vasavi Market, Opp. Sivalayam Temple, Nandigama, NTR
                  District, Andhra Pradesh – 521185
                </strong>
              </span>
              <ArrowUpRight className="contact__go" size={20} />
            </a>

            <div className="contact__actions">
              <a
                href="https://wa.me/919848414764?text=Hello,%20I%20would%20like%20to%20know%20more%20about%20Vigneswara%20Oils%20And%20Enterprises%20and%20your%20products/services."
                target="_blank"
                rel="noreferrer"
                className="btn btn-wa"
              >
                <MessageCircle size={18} /> Chat on WhatsApp
              </a>
              <a
                href={DIRECTIONS_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <Navigation size={16} /> Get directions
              </a>
            </div>
          </div>

          <div className="contact__map reveal" style={{ '--d': '0.1s' }}>
            <iframe
              title="Vigneswara Oils location map"
              src={EMBED_URL}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="contact__map-tag">
              <span className="contact__pulse" /> Nandigama, NTR District
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
