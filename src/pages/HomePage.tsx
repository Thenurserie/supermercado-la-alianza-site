import Header from '../components/Header';
import HeroCarousel from '../components/HeroCarousel';
import PromoBanner from '../components/PromoBanner';
import CategoriesSection from '../components/CategoriesSection';
import BestSellersSection from '../components/BestSellersSection';
import NewArrivalsSection from '../components/NewArrivalsSection';
import NewsletterSection from '../components/NewsletterSection';
import EmailPopup from '../components/EmailPopup';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroCarousel />
        <PromoBanner />
        <CategoriesSection />
        <BestSellersSection />
        <NewArrivalsSection />
        <NewsletterSection />
      </main>
      <Footer />
      <EmailPopup />
    </div>
  );
}
