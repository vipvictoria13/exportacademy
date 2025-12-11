import React, { useEffect } from 'react';
import Hero from '../components/home/Hero';
import Categories from '../components/home/Categories';
import Advertisement from '../components/home/Advertisement';
import FeaturedAcademies from '../components/home/FeaturedAcademies';
import Testimonials from '../components/home/Testimonials';
import CTASection from '../components/home/CTASection';

const HomePage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ paddingTop: '0px' }}>
      <Hero />
      <Categories />
      <Advertisement />
      <FeaturedAcademies />
      <Testimonials />
      <CTASection />
    </div>
  );
};

export default HomePage;