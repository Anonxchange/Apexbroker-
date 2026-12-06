import { useRef } from 'react';
import { HomeFeaturesSection } from '../components/home/HomeFeaturesSection';
import { HomeHeroSection } from '../components/home/HomeHeroSection';
import { HomeLiveNowSection } from '../components/home/HomeLiveNowSection';
import { HomePricingSection } from '../components/home/HomePricingSection';
import { HomeScalingSection } from '../components/home/HomeScalingSection';
import { HomeSkillsSection } from '../components/home/HomeSkillsSection';
import { HomeStepsSection } from '../components/home/HomeStepsSection';
import { HomeWhySection } from '../components/home/HomeWhySection';
import { usePageRuntime } from '../hooks/usePageRuntime';

const HOME_TITLE = "Apexbridge Funded – Broker backed, industry leading";
const HOME_BODY_CLASS = "home wp-singular page-template page-template-page-home page-template-page-home-php page page-id-8264 wp-theme-blueberry-excelprop-v3-13 theme-blueberry-excelprop-v3-13 woocommerce-js woocommerce-active elementor-default elementor-kit-339737 elementor-page elementor-page-8264";

export function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  usePageRuntime({
    title: HOME_TITLE,
    bodyClass: HOME_BODY_CLASS,
    containerRef,
  });

  return (
    <div ref={containerRef}>
      <HomeHeroSection />
      <HomeFeaturesSection />
      <HomePricingSection />
      <HomeLiveNowSection />
      <HomeStepsSection />
      <HomeSkillsSection />
      <HomeWhySection />
      <HomeScalingSection />
    </div>
  );
}
