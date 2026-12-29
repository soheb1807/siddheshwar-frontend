import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import MenuSection from "./components/MenuSection";
import SetupKit from "./components/SetupKit";
import ProfitCalculator from "./components/ProfitCalculator";
import ProcessSteps from "./components/ProcessSteps";
import VideoReviews from "./components/VideoReviews";
import TeamSection from "./components/TeamSection";
import EnquiryForm from "./components/EnquiryForm";
import MobileBottomBar from "./components/MobileBottomBar";
import Footer from "./components/Footer";
import AboutUs from "./components/AboutUs";

export default function App() {
  return (
    <div className="min-h-screen bg-[#FFF8F0] text-[#3E1C0A] overflow-x-hidden pb-16 md:pb-0">
      <Navbar />
      <Hero />
      <Highlights />
      <MenuSection />
      <SetupKit />
      <AboutUs />
      <ProfitCalculator />
      <ProcessSteps />
      <VideoReviews />
      <EnquiryForm />
      <Footer />
      <MobileBottomBar />
    </div>
  );
}
