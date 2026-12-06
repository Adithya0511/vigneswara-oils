import { ArrowRight } from 'lucide-react';
import './CategoriesSection.css';

const categories = [
  { name: 'Groundnut Oil', note: 'Filtered · Traditional' },
  { name: 'Palm Oil', note: 'Refined palmolein' },
  { name: 'Sunflower Oil', note: 'Light · Vitamin E' },
  { name: 'Coconut Oil', note: 'Cooking & care' },
  { name: 'Essential Oils', note: 'Speciality range' },
];

const CategoriesSection = () => {
  return (
    <section className="section range">
      <div className="container range__grid">
        <div className="range__intro">
          <p className="eyebrow reveal">
            <span className="num">03</span> Categories
          </p>
          <h2 className="display reveal" style={{ '--d': '0.06s' }}>
            The full <em>range</em> we trade in.
          </h2>
          <p className="lead reveal" style={{ '--d': '0.12s' }}>
            Beyond our three core oils, we source and supply a wider range of categories for
            retailers and businesses across the region.
          </p>
          <a href="#contact" className="btn btn-gold reveal" style={{ '--d': '0.18s' }}>
            Ask about availability <ArrowRight size={18} />
          </a>
        </div>

        <ol className="range__list">
          {categories.map((c, i) => (
            <li key={c.name} className="reveal" style={{ '--d': `${i * 0.06}s` }}>
              <span className="range__num">0{i + 1}</span>
              <span className="range__name">{c.name}</span>
              <span className="range__note">{c.note}</span>
              <ArrowRight className="range__arrow" size={22} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default CategoriesSection;
