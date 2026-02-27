import './SectionHeading.css';

// SectionHeading is a small title block with optional helper text.
// Props:
// - title: main heading text
// - subtitle: short line of descriptive text
const SectionHeading = ({ title, subtitle }) => {
  return (
    <div className="section-heading">
      <h2 className="section-heading__title">{title}</h2>
      {subtitle ? <p className="section-heading__subtitle">{subtitle}</p> : null}
    </div>
  );
};

export default SectionHeading;
