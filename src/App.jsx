import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import AboutUs from "./components/AboutUs";
import MenuSection from "./components/MenuSection";
import OutletsMap from "./components/OutletsMap";
import VideoReviews from "./components/VideoReviews";
import SetupKit from "./components/SetupKit";
import ProfitCalculator from "./components/ProfitCalculator";
import ProcessSteps from "./components/ProcessSteps";
import EnquiryForm from "./components/EnquiryForm";
import Footer from "./components/Footer";
import MobileBottomBar from "./components/MobileBottomBar";

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFF8F0] text-[#3E1C0A] overflow-x-hidden pb-16 md:pb-0">
      <Navbar />
      <Hero />
      <Highlights />
      <AboutUs />
      <MenuSection />
      <OutletsMap />
      <VideoReviews />
      <SetupKit />
      <ProfitCalculator />
      <ProcessSteps />
      <EnquiryForm />
      <Footer />
      <MobileBottomBar />
    </div>
  );
}
