import React, { useState } from "react";
import ExplifiedCTA from "../sections/ExplifiedCTA";
import GameAppsSection from "../sections/GameAppsSection";
import BrandsSection from "../sections/BrandsSection";
import BlogSection from "../sections/BlogSection";
import ExplifiedSection from "../sections/ExplifiedSection";
import Hero from "../sections/Hero";
// import IntegrationScroller from "../sections/IntegrationScroller";
import PerformanceSection from "../sections/performanceSection";
import FeaturedProducts from "../sections/ProductCard";
import ProductShowcase from "../sections/Tools";
import WhyChooseExplified from "../sections/WhyChoose";
import WhyExplified from "../sections/Whyexplified";
import ContentLabs from "./ContentLabs";
import IndustriesPage from "./Industries";
import GetAdvisoryModal from "../common/GetAdvisoryModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);

  return (
    <>
      <Hero onOpenModal={openModal} />
      {/* <IndustriesPage/> */}
      {/* <div className="relative h-px w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[100px] bg-primary/20 blur-[60px]" />
      </div> */}
      <ProductShowcase />
      {/* <ContentLabs /> */}
      <FeaturedProducts />
      {/* <WhyExplified /> */}
      <GameAppsSection />
      <BrandsSection />
      <BlogSection />
      <ExplifiedCTA />
      <GetAdvisoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
