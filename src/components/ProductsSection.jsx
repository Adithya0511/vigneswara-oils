import { ArrowUpRight } from 'lucide-react';
import './ProductsSection.css';

const products = [
  {
    code: 'PM',
    name: 'Palmolein Oil',
    description:
      'Premium refined palmolein with high oxidative stability — the dependable choice for commercial frying and everyday cooking.',
    image: '/palmolein-oil.jpg',
    brand: 'Vinayaka Gold',
    maker: 'Packed & marketed by us',
    pack: '13 kg tin',
    tags: ['Refined', 'Commercial frying'],
    tint: '#e3a92b',
  },
  {
    code: 'SF',
    name: 'Sunflower Oil',
    description:
      'Light, clean-tasting and rich in Vitamin E. Ideal for daily cooking, baking and dressings in homes and kitchens alike.',
    image: '/sunflower-oil.jpg',
    brand: 'Gold Drop',
    maker: 'by Lohiya Group, Hyderabad',
    pack: '15 kg tin',
    tags: ['Refined', 'Light & healthy'],
    tint: '#7fb08a',
  },
  {
    code: 'GN',
    name: 'Groundnut Oil',
    description:
      'Authentic filtered groundnut oil with a rich, nutty aroma that brings traditional dishes and pickles to life.',
    image: '/groundnut-oil.jpg',
    brand: 'Vinayaka',
    maker: 'Packed & marketed by us',
    pack: '15 kg tin',
    tags: ['Double filtered', 'Pickle special'],
    tint: '#c97a17',
  },
];

const ProductsSection = () => {
  return (
    <section id="products" className="section products">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow reveal">
              <span className="num">02</span> Our products
            </p>
            <h2 className="display reveal" style={{ '--d': '0.06s' }}>
              Three essential oils, <em>supplied in bulk</em>.
            </h2>
          </div>
          <p className="lead reveal" style={{ '--d': '0.12s' }}>
            Every tin we distribute comes from trusted refiners and packers. Order a few tins or in
            bulk — we keep stock moving so your shelves never run dry.
          </p>
        </div>

        <div className="products__grid">
          {products.map((p, i) => (
            <article
              key={p.code}
              className="product reveal"
              style={{ '--d': `${i * 0.1}s`, '--tint': p.tint }}
            >
              <div className="product__media">
                <img src={p.image} alt={`${p.name} tin`} loading="lazy" />
                <span className="product__code">{p.code}</span>
              </div>
              <div className="product__body">
                <div className="product__row">
                  <span className="product__index">0{i + 1}</span>
                  <h3 className="product__name">{p.name}</h3>
                </div>
                <dl className="product__specs">
                  <div>
                    <dt>Brand</dt>
                    <dd>
                      {p.brand} <small>{p.maker}</small>
                    </dd>
                  </div>
                  <div>
                    <dt>Pack</dt>
                    <dd>{p.pack}</dd>
                  </div>
                </dl>
                <p className="product__desc">{p.description}</p>
                <ul className="product__tags">
                  {p.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <a href="#contact" className="product__link">
                  Enquire for pricing <ArrowUpRight size={18} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
