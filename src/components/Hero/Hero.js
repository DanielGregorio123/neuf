import './Hero.css';
import { useEffect, useMemo, useState } from 'react';
import Button from '../Button/Button';

// Hero is the top banner section with a CTA and a large image.
// Props:
// - stats: array of small highlight strings for quick value props
const Hero = ({ stats, images }) => {
  const heroImages = useMemo(() => (images && images.length ? images : []), [images]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (heroImages.length <= 1) {
      return undefined;
    }

    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <section className="hero">
      <div className="hero__content">
       <span className="hero__tag">New. Neu. Now.</span>
<h1 className="hero__title">Find your next Laptop at Neuf</h1>
<p className="hero__text">
  The latest in laptop technology, curated for performance and designed for the future. From ultra-portables to creative powerhouses.
</p>  
        <div className="hero__actions">
          <Button label="Shop now" variant="primary" size="lg" onClick={() => {}} />
          <Button label="Learn more" variant="ghost" size="lg" onClick={() => {}} />
        </div>
        <div className="hero__stats">
          {stats.map((item) => (
            <span key={item.id} className="hero__stat">
              {item.label}
            </span>
          ))}
        </div>
      </div>
      {heroImages.length ? (
        <div className="hero__image">
          <div className="hero__image-frame">
            {heroImages.map((src, index) => (
              <img
                key={`${src}-${index}`}
                src={src}
                alt="Laptop"
                className={index === activeIndex ? 'hero__image-slide is-active' : 'hero__image-slide'}
              />
            ))}
          </div>
          <div className="hero__image-dots">
            {heroImages.map((_, index) => (
              <span key={index} className={index === activeIndex ? 'hero__dot is-active' : 'hero__dot'} />
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default Hero;
