import { useState } from 'react';
import './NavBar.css';
import IconButton from '../IconButton/IconButton';

const NavBar = ({ links, brand }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen((current) => !current);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <header className={`nav ${isOpen ? 'is-open' : ''}`}>
      <div className="nav__top">
        <div className="nav__brand">
          {brand?.logo ? (
            <img src={brand.logo} alt={brand.name || 'Logo'} className="nav__logo-image" />
          ) : (
            <div className="nav__logo-fallback">LS</div>
          )}
          <div>
            <p className="nav__title">{brand?.name || 'Neuf'}</p>
            <p className="nav__subtitle">{brand?.tagline || 'The New Standard in Laptops.'}</p>
          </div>
        </div>
        <button
          className="nav__toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="nav-drawer"
          onClick={toggleMenu}
        >
          <span className="nav__toggle-line" />
          <span className="nav__toggle-line" />
          <span className="nav__toggle-line" />
        </button>
      </div>

      <div className="nav__drawer" id="nav-drawer">
        <nav className="nav__links">
          {links.map((link) => (
            <button className="nav__link" key={link.id} type="button" onClick={closeMenu}>
              {link.label}
            </button>
          ))}
        </nav>

        <div className="nav__actions">
          <IconButton icon="🔍" label="Search" onClick={closeMenu} />
          <IconButton icon="👤" label="Account" onClick={closeMenu} />
          <IconButton icon="🛒" label="Cart" onClick={closeMenu} />
        </div>
      </div>
      <button className="nav__overlay" type="button" onClick={closeMenu} aria-label="Close menu" />
    </header>
  );
};

export default NavBar;
