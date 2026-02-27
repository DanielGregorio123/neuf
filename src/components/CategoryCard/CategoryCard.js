import './CategoryCard.css';
import Button from '../Button/Button';

// CategoryCard highlights a collection block (large or small).
// Props:
// - title: heading text
// - description: short supporting text
// - buttonLabel: CTA text
// - size: "large" or "small" to adjust layout
const CategoryCard = ({ title, description, buttonLabel, size, image }) => {
  const isPrimaryAction = buttonLabel?.toLowerCase() === 'shop now';
  return (
    <article className={`category-card category-card--${size}`}>
      <div className="category-card__content">
        <h3 className="category-card__title">{title}</h3>
        <p className="category-card__text">{description}</p>
        <Button label={buttonLabel} variant={isPrimaryAction ? 'primary' : 'ghost'} size="sm" onClick={() => {}} />
      </div>
      <div className="category-card__image">
        {image ? <img src={image} alt={title} /> : null}
      </div>
    </article>
  );
};

export default CategoryCard;
