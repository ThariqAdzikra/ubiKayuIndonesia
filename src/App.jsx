import HeroSection from './components/HeroSection';
import USPSection from './components/USPSection';
import EducationSection from './components/EducationSection';
import StorytellingSection from './components/StorytellingSection';
import OrderSection from './components/OrderSection';
import FooterSection from './components/FooterSection';

export default function App() {
  return (
    <div className="min-h-screen bg-com-bg">
      <HeroSection />
      <USPSection />
      <EducationSection />
      <StorytellingSection />
      <OrderSection />
      <FooterSection />
    </div>
  );
}
