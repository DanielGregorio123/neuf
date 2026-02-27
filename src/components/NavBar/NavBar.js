import './NavBar.css';
import IconButton from '../IconButton/IconButton';

// NavBar renders the brand, nav links, and action icons.
// Props:
// - links: array of { id, label } for navigation labels
const NavBar = ({ links, brand }) => {
  return (
    <header className="nav">
      <div className="nav__brand">
        <div className="nav__logo-box">
          {brand?.logo ? (
            <img src={brand.logo} alt={brand.name || 'Logo'} className="nav__logo-image" />
          ) : (
            'LS'
          )}
        </div>
        <div>
          <p className="nav__title">{brand?.name || 'Neuf'}</p>
          <p className="nav__subtitle">{brand?.tagline || 'The New Standard in Laptops.'}</p>
        </div>
      </div>

      <nav className="nav__links">
        {links.map((link) => (
          <button className="nav__link" key={link.id} type="button">
            {link.label}
          </button>
        ))}
      </nav>

      <div className="nav__actions">
        <IconButton icon="🔍" label="Search" onClick={() => {}} />
        <IconButton icon="👤" label="Account" onClick={() => {}} />
        <IconButton icon="🛒" label="Cart" onClick={() => {}} />
      </div>
    </header>
  );
};

export default NavBar;
