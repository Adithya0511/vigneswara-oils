import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import LogoMark from './LogoMark';
import './Navbar.css';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Products', href: '#products' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'Brands', href: '#brands' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }, [isOpen]);

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${isOpen ? 'nav--open' : ''}`}>
      <div className="container nav__inner">
        <a href="#home" className="nav__logo" onClick={() => setIsOpen(false)}>
          <LogoMark />
          <span className="nav__wordmark">
            <strong>Vigneswara</strong>
            <small>Oils &amp; Enterprises</small>
          </span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav__link">
              {link.name}
            </a>
          ))}
        </nav>

        <a href="#contact" className="btn btn-gold nav__cta">
          Get a Quote <ArrowUpRight size={16} />
        </a>

        <button
          className="nav__toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className="nav__drawer" aria-hidden={!isOpen}>
        <ul>
          {navLinks.map((link, i) => (
            <li key={link.name} style={{ '--i': i }}>
              <a href={link.href} onClick={() => setIsOpen(false)}>
                <span>0{i + 1}</span>
                {link.name}
              </a>
            </li>
          ))}
        </ul>
        <a href="tel:+919848414764" className="btn btn-gold nav__drawer-cta" onClick={() => setIsOpen(false)}>
          Call +91 98484 14764
        </a>
      </div>
    </header>
  );
};

export default Navbar;
