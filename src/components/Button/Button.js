import './Button.css';

// Button is a reusable UI element for primary and secondary actions.
// Props:
// - label: string for button text
// - variant: visual style ("primary" or "ghost")
// - size: "sm" | "md" | "lg" for sizing
// - onClick: click handler for simple UI feedback
// - type: button type to avoid accidental form submits
const Button = ({ label, variant = 'primary', size = 'md', onClick, type = 'button' }) => {
  return (
    <button className={`btn btn--${variant} btn--${size}`} onClick={onClick} type={type}>
      {label}
    </button>
  );
};

export default Button;
