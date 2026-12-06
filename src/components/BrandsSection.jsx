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
          <ul className="brands__oils reveal" style={{ '--d': '0.2s' }}>
            <li>
              <span className="brands__oils-tag">Our own brand</span>
              <strong>Vinayaka</strong>
              <p>
                Vinayaka Gold refined palmolein and Vinayaka double filtered groundnut oil, packed
                and marketed by Vigneswara Oils And Enterprises.
              </p>
            </li>
            <li>
              <span className="brands__oils-tag">Sunflower oil</span>
              <strong>Gold Drop</strong>
              <p>
                Refined sunflower oil from the Lohiya Group of Hyderabad, a refiner since 1990.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
