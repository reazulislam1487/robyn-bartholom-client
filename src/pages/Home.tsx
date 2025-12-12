import { useState } from "react";

import AboutSection from "@/components/home/AboutSection";
import Banner from "@/components/home/Banner";
import BringAuthentic from "@/components/home/BringAuthentic";
import InsightsSection from "@/components/home/InsightsSection";
import ProfessionalHighlights from "@/components/home/ProfessonalHightlights";
import TestimonialsSection from "@/components/home/TestmonialsSection";
import SpinnerCustom from "@/components/FullPageSpinner";


const Home = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="min-h-screen relative">
      {/* Full page loading spinner */}
      {isLoading && (
        <div className="fixed inset-0 bg-white flex justify-center items-center z-50">
          <SpinnerCustom />
        </div>
      )}

      <Banner />
      <AboutSection />

      <ProfessionalHighlights onLoadingChange={setIsLoading} />

      <InsightsSection />
      <TestimonialsSection />
      <BringAuthentic />
    </div>
  );
};

export default Home;
