import './CategoryGrid.css';
import CategoryCard from '../CategoryCard/CategoryCard';

// CategoryGrid places one large card next to stacked smaller cards.
// Props:
// - items: array of category objects
const CategoryGrid = ({ items }) => {
  // First item is styled as the main large card.
  const [main, ...rest] = items;

  return (
    <section className="category-grid">
      <div className="category-grid__main">
        <CategoryCard {...main} />
      </div>
      <div className="category-grid__aside">
        {rest.map((item) => (
          <CategoryCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
