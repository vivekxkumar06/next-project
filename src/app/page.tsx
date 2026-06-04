

// import React from 'react'

import Featuredcourses from "@/components/Featuredcourses";
import HeroSection from "@/components/HeroSection";
import Instructors from "@/components/Instructors";
import Testmonialcard from "@/components/Testmonialcard";
import UpcomingWebinar from "@/components/UpcomingWebinar";
import WhyChooseus from "@/components/WhyChooseus";
import Footer from "@/components/Footer";    

export default function page() {
  return (
    <div className="text-5xl text-red-500">
      <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02]">
      
        <HeroSection />
        <Featuredcourses />
        <WhyChooseus/>
        <Testmonialcard />
        <UpcomingWebinar />
        <Instructors />
        <Footer />
      
      </main>

    </div>
  )
}
