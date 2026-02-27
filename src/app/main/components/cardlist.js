import { useState } from 'react';
import './cardlist.css';
import SectionHeading from '../../../components/SectionHeading/SectionHeading';
import ProductCard from '../../../components/ProductCard/ProductCard';

const CardList = ({ tabs, items }) => {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  return (
    <section className="cardlist">
      <div className="cardlist__header">
        <SectionHeading title="Our Trendy Products" subtitle="Curated picks for every workflow." />
        <div className="cardlist__tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`cardlist__tab ${activeTab === tab ? 'is-active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      <div className="cardlist__grid">
        {items.map((item) => (
          <ProductCard key={item.id} {...item} />
        ))}
      </div>
    </section>
  );
};

export default CardList;
