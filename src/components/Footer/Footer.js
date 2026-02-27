import './Footer.css';
import Button from '../Button/Button';

// Footer provides a multi-column layout plus a newsletter form.
// Props:
// - columns: array of { id, title, links }
const Footer = ({ columns }) => {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <div className="footer__logo">LS</div>
        <div>
          <p className="footer__title">Laptop shop</p>
          <p className="footer__text">A simple UI-only storefront layout.</p>
        </div>
      </div>

      <div className="footer__columns">
        {columns.map((column) => (
          <div key={column.id} className="footer__column">
            <p className="footer__heading">{column.title}</p>
            <ul className="footer__list">
              {column.links.map((link) => (
                <li key={link}>{link}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer__newsletter">
        <p className="footer__heading">Newsletter</p>
        <p className="footer__text">Get updates on new laptop drops.</p>
        <div className="footer__form">
          <input className="footer__input" type="email" placeholder="Email address" />
          <Button label="Join" variant="primary" size="sm" onClick={() => {}} />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
