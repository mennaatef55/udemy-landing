import React from "react";
import Navbar from "./components/Navbar";
import Banner from "./components/Banner";
import CoursesSection from "./components/CoursesSection";
import CategoriesSection from "./components/CategoriesSection";
import FeaturedTopics from "./components/FeaturedTopics";
import TrustedCompanies from "./components/TrustedCompanies";

function App() {
  return (
    <div>
      <Navbar />
      <Banner />
      <CoursesSection />
      <CategoriesSection />
      <FeaturedTopics />
      <TrustedCompanies />
    </div>
  );
}

export default App;
