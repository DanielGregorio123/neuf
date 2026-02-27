import './InfoStrip.css';

// InfoStrip renders small value props in a horizontal row.
// Props:
// - items: array of { id, title, description }
const InfoStrip = ({ items }) => {
  return (
    <section className="info-strip">
      {items.map((item) => (
        <div key={item.id} className="info-strip__card">
          <div className="info-strip__icon">◆</div>
          <div>
            <p className="info-strip__title">{item.title}</p>
            <p className="info-strip__text">{item.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default InfoStrip;
