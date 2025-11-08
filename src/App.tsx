import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { FeaturedProducts } from './components/FeaturedProducts';
import { NaturalIngredients } from './components/NaturalIngredients';
import { EcoCommitment } from './components/EcoCommitment';
import { Testimonials } from './components/Testimonials';
import { SocialGallery } from './components/SocialGallery';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <FeaturedProducts />
        <NaturalIngredients />
        <EcoCommitment />
        <Testimonials />
        <SocialGallery />
      </main>
      <Footer />
    </div>
  );
}
