import './page.css';
import NavBar from '../../../components/NavBar/NavBar';
import Hero from '../../../components/Hero/Hero';
import CategoryGrid from '../../../components/CategoryGrid/CategoryGrid';
import DealSection from '../../../components/DealSection/DealSection';
import InfoStrip from '../../../components/InfoStrip/InfoStrip';
import Footer from '../../../components/Footer/Footer';
import CardList from '../components/cardlist';
import {
  brand,
  categories,
  dealImage,
  footerColumns,
  heroImages,
  heroStats,
  highlights,
  navLinks,
  productTabs,
  products
} from '../../../services/mockData';

const HomePage = () => {
  return (
    <div className="page">
      <NavBar links={navLinks} brand={brand} />
      <main className="page__content">
        <Hero stats={heroStats} images={heroImages} />
        <CategoryGrid items={categories} />
        <CardList tabs={productTabs} items={products} />
        <DealSection image={dealImage} />
        <InfoStrip items={highlights} />
      </main>
      <Footer columns={footerColumns} />
    </div>
  );
};

export default HomePage;
