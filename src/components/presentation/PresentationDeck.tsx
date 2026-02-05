import { useState, useEffect, useCallback } from "react";
import SlideContainer from "./SlideContainer";
import SlideNavigation from "./SlideNavigation";
import TitleSlide from "./slides/TitleSlide";
import GeoIntroSlide from "./slides/GeoIntroSlide";
import ActionPlanSlide from "./slides/ActionPlanSlide";
import SolutionSlide from "./slides/SolutionSlide";
import PlatformIntegrationSlide from "./slides/PlatformIntegrationSlide";
import RevenueSlide from "./slides/RevenueSlide";
import PartnersSlide from "./slides/PartnersSlide";
import PricingSlide from "./slides/PricingSlide";
import CTASlide from "./slides/CTASlide";

const slides = [
  TitleSlide,
  SolutionSlide,
  GeoIntroSlide,
  ActionPlanSlide,
  RevenueSlide,
  PlatformIntegrationSlide,
  PartnersSlide,
  CTASlide,
];

const PresentationDeck = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const goToNext = useCallback(() => {
    setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1));
  }, []);

  const goToPrevious = useCallback(() => {
    setCurrentSlide((prev) => Math.max(prev - 1, 0));
  }, []);

  const goToSlide = useCallback((index: number) => {
    setCurrentSlide(index);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goToNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToPrevious();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrevious]);

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <div className="min-h-screen bg-background">
      <SlideContainer slideKey={currentSlide}>
        <CurrentSlideComponent />
      </SlideContainer>
      
      <SlideNavigation
        currentSlide={currentSlide}
        totalSlides={slides.length}
        onPrevious={goToPrevious}
        onNext={goToNext}
        onGoToSlide={goToSlide}
      />
    </div>
  );
};

export default PresentationDeck;
