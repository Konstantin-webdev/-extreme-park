
import AboutSection from "./components/AboutSection";
import AnimatedText from "./components/AnimatedText";
import Footer from "./components/Footer";
import FullscreenReviews from "./components/FullscreenReviews";
import Hero from "./components/Hero";
import ParallaxScene from "./components/ParallaxForest";
import TrailsSection from "./components/TrailsSection";

export default function Home() {
  return (
    <>
      <ParallaxScene
        backgroundImage="/images/forest-bg.webp"
        treesImage="/images/trees-only.webp"
        grassImage="/images/grass-only.webp"
        speed={{ bg: 0.5, trees: 1.5, grass: -1 }}
      >
        {/* Статичный текст */}
        <div className="flex flex-col items-center pt-[33vh]">
          <h2 className="font-heading uppercase text-3xl md:text-5xl text-white/80 tracking-wide mb-2">
            Экстрим-парк в
          </h2>
          {/* Динамичный текст */}
          <AnimatedText
            text="Новотроицке"
            className="font-heading uppercase text-5xl md:text-7xl text-white text-center leading-tight"
            delay={0.3}
            duration={1}
          />
        </div>
      </ParallaxScene>
      <AboutSection />
      <TrailsSection />
      <FullscreenReviews />
      <Hero />
      <Footer />

    </>
  );
}
