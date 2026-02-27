import './IconButton.css';

// IconButton is a small, circular button for icons in the header.
// Props:
// - icon: string or element to display
// - label: accessible label text
// - onClick: simple UI handler
const IconButton = ({ icon, label, onClick }) => {
  return (
    <button className="icon-button" onClick={onClick} aria-label={label} type="button">
      <span className="icon-button__icon">{icon}</span>
    </button>
  );
};

export default IconButton;
