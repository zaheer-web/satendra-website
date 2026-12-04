import React from "react";

import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

import logo from "../assets/hero-banner.png";

// Social Media SVG Icons
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5">
    <rect
      x="3"
      y="3"
      width="18"
      height="18"
      rx="5"
      stroke="currentColor"
      strokeWidth="2"
    />
    <circle
      cx="12"
      cy="12"
      r="4"
      stroke="currentColor"
      strokeWidth="2"
    />
    <circle cx="18" cy="6" r="1" fill="currentColor" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.6V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.2V13H10v8h3.5Z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.5L5.5 22H2.3l7.3-8.4L1.8 2h6.4l4.4 6.9L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
  </svg>
);

function Footer() {
  return (
    <footer className="w-full overflow-hidden">

      {/* Tricolor Border */}
      <div className="flex h-1.5 w-full">
        <div className="w-1/3 bg-orange-600"></div>
        <div className="w-1/3 bg-white"></div>
        <div className="w-1/3 bg-green-600"></div>
      </div>

      {/* Footer Main */}
      <div className="bg-gradient-to-r from-orange-700 via-orange-600 to-orange-700 text-white">

        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-4">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-center gap-5 lg:gap-0">

            {/* Logo & Name */}
            <div className="flex items-center justify-center lg:justify-start gap-3 lg:pr-5">

              <img
                src={logo}
                alt="Satendra Awana"
                className="w-14 h-14 sm:w-16 sm:h-16 object-contain shrink-0"
              />

              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold leading-tight">
                  सतेंद्र अवाना
                </h2>

                <p className="text-[11px] sm:text-xs leading-5 text-white/90">
                  Vice President, BJYM, UP
                  <br />
                  भारतीय जनता युवा मोर्चा
                </p>
              </div>

            </div>

            {/* Contact Information */}
            <div className="lg:border-l lg:border-r border-white/40 px-4 lg:px-5 space-y-3">

              <a
                href="tel:+919718800830"
                className="flex items-center gap-3 text-xs sm:text-sm hover:text-yellow-200 transition"
              >
                <Phone size={17} className="shrink-0" />

                <span>+91 9718800830</span>
              </a>

              <a
                href="mailto:satendraawanabjp@gmail.com"
                className="flex items-center gap-3 text-xs sm:text-sm hover:text-yellow-200 transition break-all"
              >
                <Mail size={17} className="shrink-0" />

                <span>satendraawanabjp@gmail.com</span>
              </a>

            </div>

            {/* Address */}
            <div className="lg:border-r border-white/40 px-4 lg:px-5">

              <div className="flex items-start gap-3 justify-center lg:justify-start">

                <MapPin
                  size={20}
                  className="shrink-0 mt-1"
                />

                <p className="text-xs sm:text-sm leading-5">
                  9M, Gulistanpur, Tilapta Chowk,
                  <br />
                  Dadri, Uttar Pradesh - 201310
                </p>

              </div>

            </div>

            {/* Social Media */}
            <div className="flex flex-col items-center gap-3">

              <h3 className="text-sm sm:text-base font-bold">
                सोशल मीडिया से जुड़ें
              </h3>

              <div className="flex items-center gap-3">

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/satenderawana/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-white text-pink-600 flex items-center justify-center hover:scale-110 transition"
                >
                  <InstagramIcon />
                </a>

                {/* Facebook */}
                <a
                  href="#"
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-full bg-white text-blue-600 flex items-center justify-center hover:scale-110 transition"
                >
                  <FacebookIcon />
                </a>

                {/* X */}
                <a
                  href="#"
                  aria-label="X"
                  className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition"
                >
                  <XIcon />
                </a>

                {/* YouTube */}
                <a
                  href="#"
                  aria-label="YouTube"
                  className="w-8 h-8 rounded-full bg-white text-red-600 flex items-center justify-center hover:scale-110 transition"
                >
                  <YoutubeIcon />
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;