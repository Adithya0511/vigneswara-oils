import { ArrowUp } from 'lucide-react';
import LogoMark from './LogoMark';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="footer__logo">
              <LogoMark size={40} />
              <span>Vigneswara Oils</span>
            </a>
            <p>
              Your trusted partner for wholesale distribution of edible oils and related products.
              Delivering quality and reliability since 2018.
            </p>
          </div>

          <div className="footer__col">
            <h4>Explore</h4>
            <ul>
              <li><a href="#about">About us</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#why-us">Why choose us</a></li>
              <li><a href="#brands">Brands</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Products</h4>
            <ul>
              <li><a href="#products">PM Oil — Palmolein</a></li>
              <li><a href="#products">SF Oil — Sunflower</a></li>
              <li><a href="#products">GN Oil — Groundnut</a></li>
              <li><a href="#products">Other edible oils</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Reach us</h4>
            <ul>
              <li><a href="tel:+919848414764">+91 98484 14764</a></li>
              <li><a href="mailto:info@vigneswaraoils.com">info@vigneswaraoils.com</a></li>
              <li className="footer__addr">Vasavi Market, Opp. Sivalayam Temple, Nandigama, AP – 521185</li>
            </ul>
          </div>
        </div>

        <p className="footer__giant" aria-hidden="true">Vigneswara</p>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Vigneswara Oils And Enterprises. All rights reserved.</p>
          <a href="#home" className="footer__top-link">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
