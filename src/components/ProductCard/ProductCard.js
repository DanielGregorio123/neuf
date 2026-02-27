import './ProductCard.css';
import { formatPrice } from '../../utilities/formatters';
import Button from '../Button/Button';
import Card from '../ui/card';

// ProductCard renders a single product preview.
// Props:
// - name: product name
// - price: number for display
// - rating: number to show stars
// - image: optional image path
const ProductCard = ({ name, price, rating, image, specs }) => {
  const stars = Math.round(rating);
  const specEntries = specs ? Object.entries(specs) : [];

  return (
    <Card className="product-card">
      <div className="product-card__media">
        {image ? <img src={image} alt={name} /> : null}
        <span className="product-card__badge">New</span>
      </div>
      <div className="product-card__info">
        <h3 className="product-card__title">{name}</h3>
        <div className="product-card__meta">
          <div className="product-card__stars">
            {Array.from({ length: 5 }).map((_, index) => (
              <span key={index} className={index < stars ? 'star star--on' : 'star'}>
                ★
              </span>
            ))}
          </div>
          <span className="product-card__price">{formatPrice(price)}</span>
        </div>
        {specEntries.length ? (
          <ul className="product-card__specs">
            {specEntries.map(([label, value]) => (
              <li key={label}>
                <span className="product-card__spec-label">{label}</span>
                <span className="product-card__spec-value">{value}</span>
              </li>
            ))}
          </ul>
        ) : null}
        <Button label="Add to cart" variant="ghost" size="sm" onClick={() => {}} />
      </div>
    </Card>
  );
};

export default ProductCard;
