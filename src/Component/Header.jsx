import React from "react";
import { UserRound } from "lucide-react";
import logo from "../assets/logo.png";

// Instagram Icon
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
    <rect
      x="3"
      y="3"
      width="18"
      height="18"
      rx="5"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <circle
      cx="12"
      cy="12"
      r="4"
      stroke="currentColor"
      strokeWidth="1.7"
    />
    <circle cx="18" cy="6" r="1" fill="currentColor" />
  </svg>
);

// Facebook Icon
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.2V13H10v8h3.5Z" />
  </svg>
);

// X Icon
const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.5L5.5 22H2.3l7.3-8.4L1.8 2h6.4l4.4 6.9L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
  </svg>
);

// YouTube Icon
const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
  </svg>
);

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white">

      {/* MAIN HEADER */}
      <div className="bg-white">

        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10">

          <div className="min-h-[82px] flex items-center justify-between gap-4">

            {/* LOGO AND BRAND */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0">

              <img
                src={logo}
                alt="Lotus Logo"
                className="w-12 h-12 sm:w-16 sm:h-16 object-contain"
              />

              <div className="border-l border-orange-200 pl-3 sm:pl-4">

                <h1 className="text-xl sm:text-2xl md:text-[28px] font-medium text-orange-700 leading-tight tracking-wide">
                  सतेंद्र अवाना
                </h1>

                <p className="text-[11px] sm:text-sm text-gray-600 font-normal tracking-wide mt-1">
                  भारतीय जनता पार्टी
                </p>

              </div>

            </div>

            {/* DESIGNATION */}
            <div className="hidden md:flex flex-1 justify-center">

              <div className="text-center px-7 py-2 border-x border-orange-100">

                <p className="text-sm lg:text-base text-gray-700 font-medium tracking-wide">
                  Vice President, BJYM, UP
                </p>

                <div className="w-12 h-[2px] bg-orange-500 mx-auto mt-2 rounded-full" />

              </div>

            </div>

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-3 sm:gap-5">

              {/* SOCIAL ICONS */}
              <div className="hidden sm:flex items-center gap-2">

                <a
                  href="https://www.instagram.com/satenderawana/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white flex items-center justify-center hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                >
                  <InstagramIcon />
                </a>

                <a
                  href="#"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                >
                  <FacebookIcon />
                </a>

                <a
                  href="#"
                  aria-label="X"
                  className="w-9 h-9 rounded-full bg-gray-900 text-white flex items-center justify-center hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                >
                  <XIcon />
                </a>

                <a
                  href="#"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full bg-red-600 text-white flex items-center justify-center hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                >
                  <YoutubeIcon />
                </a>

              </div>

              {/* CONTACT BUTTON */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-700 to-orange-500 hover:from-orange-800 hover:to-orange-600 text-white px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium tracking-wide shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 whitespace-nowrap"
              >
                <UserRound size={17} strokeWidth={1.8} />
                <span>जनसंपर्क करें</span>
              </a>

            </div>

          </div>

        </div>

      </div>

      {/* BOTTOM REVERSED FILLED WAVE */}
      <div className="relative w-full h-[48px] sm:h-[58px] md:h-[68px] bg-white overflow-hidden">

        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >

          {/* Orange Filled Wave - Above Curve */}
          <path
            d="
              M0 25
              C160 75 320 70 480 35
              C640 0 800 10 960 45
              C1120 75 1260 75 1440 25
              L1440 0
              L0 0
              Z
            "
            fill="#f05a0a"
          />

          {/* White Curved Layer */}
          <path
            d="
              M0 19
              C160 69 320 64 480 29
              C640 -6 800 4 960 39
              C1120 69 1260 69 1440 19
            "
            fill="none"
            stroke="#ffffff"
            strokeWidth="5"
          />

          {/* Orange Accent */}
          <path
            d="
              M0 25
              C160 75 320 70 480 35
              C640 0 800 10 960 45
              C1120 75 1260 75 1440 25
            "
            fill="none"
            stroke="#f97316"
            strokeWidth="2.5"
          />

          {/* Green Accent */}
          <path
            d="
              M0 30
              C160 80 320 75 480 40
              C640 5 800 15 960 50
              C1120 80 1260 80 1440 30
            "
            fill="none"
            stroke="#15803d"
            strokeWidth="2"
          />

        </svg>

      </div>

    </header>
  );
}

export default Header;