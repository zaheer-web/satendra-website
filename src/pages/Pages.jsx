import React from "react";

import AboutIntro from "../Component/AboutIntro";
import ProfileDetails from "../Component/ProfileDetails";
import Activities from "../Component/Activities";
import EventsNewsLocation from "../Component/EventsNewsLocation";
import Contact from "../Component/Contact";

import Footer from "../Component/Footer";
import Header from "../Component/Header";
import Navbar from "../Component/Navbar";
import HeroSection from "../Component/HeroSection";


function Pages() {
  return (
    <>
      <Header />

      <Navbar />

      <main>
        {/* Home */}
        <div id="home" className="scroll-mt-36">
          <HeroSection/>
        </div>

        {/* Introduction */}
        <div id="about" className="scroll-mt-36">
          <AboutIntro />
        </div>

        {/* Political Journey & Responsibilities */}
        <div id="political-journey" className="scroll-mt-36">
          <ProfileDetails />
        </div>

        {/* Activities */}
        <div id="activities" className="scroll-mt-36">
          <Activities />
        </div>

        {/* Upcoming Events & News */}
        <div id="events" className="scroll-mt-36">
          <EventsNewsLocation />
        </div>

        {/* Contact Section */}
        <Contact />

      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default Pages;