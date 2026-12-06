import { Check } from 'lucide-react';
import './BrandsSection.css';

const brands = [
  { name: 'Britannia', logo: '/britannia.png' },
  { name: "Lay's", logo: '/lays.png' },
];

const highlights = [
  'Quality assured products',
  'Trusted market brands',
  'Reliable supply network',
  'Customer-focused service',
];

const BrandsSection = () => {
  return (
    <section id="brands" className="section brands">
      <div className="container brands__grid">
        <div>
          <p className="eyebrow reveal">
            <span className="num">05</span> Brands we deal with
          </p>
          <h2 className="display reveal" style={{ '--d': '0.06s' }}>
            Names your customers <em>already trust</em>.
          </h2>
          <p className="lead reveal" style={{ '--d': '0.12s' }}>
            Alongside edible oils, we distribute products from widely recognised brands — so our
            partners can stock their shelves with confidence.
          </p>
          <ul className="brands__highlights">
            {highlights.map((h, i) => (
              <li key={h} className="reveal" style={{ '--d': `${0.16 + i * 0.05}s` }}>
                <span>
                  <Check size={14} strokeWidth={3} />
                </span>
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="brands__logos">
          {brands.map((b, i) => (
            <div key={b.name} className="brands__tile reveal" style={{ '--d': `${i * 0.1}s` }}>
              <img src={b.logo} alt={`${b.name} logo`} loading="lazy" />
            </div>
          ))}
          <p className="brands__note reveal" style={{ '--d': '0.2s' }}>
            “Vigneswara Oils And Enterprises deals with recognised brands and quality products to
            serve customers with reliability and consistency.”
          </p>
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
