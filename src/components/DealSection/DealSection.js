import './DealSection.css';
import Button from '../Button/Button';

// DealSection mirrors the wireframe "deal of the week" band.
// This stays UI-only with a simple button interaction.
const DealSection = ({ image }) => {
  return (
    <section className="deal">
      <div className="deal__content">
        <span className="deal__tag">Deal of the week</span>
        <h3 className="deal__title">Save on premium laptops</h3>
        <p className="deal__text">
          Limited-time offers for power users and creators. Use this block for time-based
          promotions or seasonal highlights.
        </p>
        <Button label="View deals" variant="primary" size="md" onClick={() => {}} />
      </div>
      <div className="deal__image">
        {image ? <img src={image} alt="Deal" /> : null}
      </div>
    </section>
  );
};

export default DealSection;
