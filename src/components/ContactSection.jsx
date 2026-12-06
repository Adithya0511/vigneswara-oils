import { MapPin, Phone, Mail, Navigation, MessageCircle, ArrowUpRight } from 'lucide-react';
import './ContactSection.css';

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
              href="https://maps.google.com/?q=16-122,+Opp.+NSR+Diary,+Auto+Nagar,+Kesara,+Nandigama,+Andhra+Pradesh"
              target="_blank"
              rel="noreferrer"
              className="contact__row"
            >
              <span className="contact__icon"><MapPin size={20} /></span>
              <span>
                <small>Visit us</small>
                <strong>
                  Ground Floor, 16-122, Opp. NSR Dairy, Auto Nagar, Kesara, Nandigama, Andhra
                  Pradesh – 521185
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
                href="https://maps.google.com/?q=16-122,+Opp.+NSR+Diary,+Auto+Nagar,+Kesara,+Nandigama,+Andhra+Pradesh"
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
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15291.688326227937!2d80.287232!3d16.711831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a35a64b9b7a4219%3A0xc32a87fb2c9c73bb!2sNandigama%2C%20Andhra%20Pradesh!5e0!3m2!1sen!2sin!4v1689000000000!5m2!1sen!2sin"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="contact__map-tag">
              <span className="contact__pulse" /> Nandigama, Krishna District
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
