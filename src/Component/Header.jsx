import React from "react";
import { UserRound } from "lucide-react";
import logo from "../assets/logo.png";

// Instagram Icon
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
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
    <header className="w-full bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">

        <div className="min-h-[78px] flex items-center justify-between gap-4">

          {/* Logo and Brand */}
          <div className="flex items-center gap-3 shrink-0">

            <img
              src={logo}
              alt="Lotus Logo"
              className="w-14 h-14 sm:w-16 sm:h-16 object-contain"
            />

            <div className="border-r border-gray-200 pr-4 sm:pr-6">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-orange-700 leading-tight">
                सतेंद्र अवाना
              </h1>

              <p className="text-xs sm:text-sm font-bold text-gray-800">
                भारतीय जनता पार्टी
              </p>
            </div>

          </div>

          {/* Designation */}
          <div className="hidden md:block flex-1 text-center">

            <p className="text-sm lg:text-base font-extrabold text-gray-900">
              Vice President, BJYM, UP
            </p>

          </div>

          {/* Right Side */}
          <div className="flex items-center gap-3 sm:gap-4">

            {/* Social Icons */}
            <div className="hidden sm:flex items-center gap-2 sm:gap-3">

              <a
                href="https://www.instagram.com/satenderawana/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 text-white flex items-center justify-center hover:scale-110 transition"
              >
                <InstagramIcon />
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center hover:scale-110 transition"
              >
                <FacebookIcon />
              </a>

              <a
                href="#"
                aria-label="X"
                className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition"
              >
                <XIcon />
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center hover:scale-110 transition"
              >
                <YoutubeIcon />
              </a>

            </div>

            {/* Contact Button */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-700 to-orange-500 hover:from-orange-800 hover:to-orange-600 text-white px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm md:text-base font-bold shadow-md hover:shadow-lg transition-all duration-300 whitespace-nowrap"
            >
              <UserRound size={18} />
              जनसंपर्क करें
            </a>

          </div>

        </div>

      </div>

    </header>
  );
}

export default Header;