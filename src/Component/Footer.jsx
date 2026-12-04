
import React from "react";

import {
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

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

function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#fffaf5]">

      {/* Premium Wave Top Border */}
      <div className="relative w-full h-[90px] sm:h-[120px] -mb-1 overflow-hidden">

        <svg
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          className="absolute bottom-0 w-full h-full"
        >
          {/* Orange Wave */}
          <path
            d="M0,95 C240,145 480,10 720,65 C960,120 1200,135 1440,55 L1440,150 L0,150 Z"
            fill="#EA580C"
          />

          {/* White Decorative Wave */}
          <path
            d="M0,75 C260,130 460,0 720,48 C980,100 1200,110 1440,40"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="7"
            opacity="0.95"
          />

          {/* Green Accent Wave */}
          <path
            d="M0,95 C260,150 460,20 720,68 C980,120 1200,130 1440,60"
            fill="none"
            stroke="#16A34A"
            strokeWidth="5"
            opacity="0.95"
          />
        </svg>
      </div>

      {/* Footer Main */}
      <div className="relative bg-gradient-to-br from-orange-700 via-orange-600 to-orange-800 text-white">

        {/* Decorative Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full border border-white/10" />
          <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full border border-white/10" />
          <div className="absolute top-10 right-[35%] w-40 h-40 rounded-full bg-white/5 blur-3xl" />
        </div>

        <div className="relative max-w-[1600px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-7">

          {/* Main Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

            {/* Logo & Name */}
            <div className="flex flex-col items-center lg:items-start">

              <div className="flex items-center gap-4">

                <div className="w-[72px] h-[72px] sm:w-20 sm:h-20 rounded-2xl bg-white p-2 shadow-xl shrink-0">
                  <img
                    src={logo}
                    alt="Satendra Awana"
                    className="w-full h-full object-contain rounded-xl"
                  />
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                    सतेंद्र अवाना
                  </h2>

                  <div className="w-14 h-1 bg-white rounded-full my-2" />

                  <p className="text-xs sm:text-sm text-orange-100 leading-5">
                    Vice President, BJYM, UP
                    <br />
                    भारतीय जनता युवा मोर्चा
                  </p>
                </div>

              </div>

              <p className="text-sm text-orange-100 leading-7 mt-6 max-w-xs text-center lg:text-left">
                जनसेवा, समाज के विकास और युवाओं के उज्ज्वल भविष्य के लिए
                निरंतर समर्पित।
              </p>

            </div>

            {/* Contact Information */}
            <div className="lg:border-l border-white/20 lg:pl-8">

              <h3 className="text-lg font-extrabold mb-6 flex items-center gap-2">
                संपर्क करें
                <span className="w-8 h-[2px] bg-white/70 rounded-full" />
              </h3>

              <div className="space-y-5">

                <a
                  href="tel:+919718800830"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-orange-600 transition-all">
                    <Phone size={19} />
                  </div>

                  <div>
                    <p className="text-xs text-orange-100 mb-1">
                      फोन नंबर
                    </p>

                    <p className="text-sm font-semibold group-hover:text-yellow-200 transition">
                      +91 9718800830
                    </p>
                  </div>
                </a>

                <a
                  href="mailto:satendraawanabjp@gmail.com"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-orange-600 transition-all">
                    <Mail size={19} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-orange-100 mb-1">
                      ईमेल एड्रेस
                    </p>

                    <p className="text-sm font-semibold break-all group-hover:text-yellow-200 transition">
                      satendraawanabjp@gmail.com
                    </p>
                  </div>
                </a>

              </div>
            </div>

            {/* Address */}
            <div className="lg:border-l border-white/20 lg:pl-8">

              <h3 className="text-lg font-extrabold mb-6 flex items-center gap-2">
                हमारा पता
                <span className="w-8 h-[2px] bg-white/70 rounded-full" />
              </h3>

              <div className="flex items-start gap-4">

                <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
                  <MapPin size={21} />
                </div>

                <div>
                  <p className="text-xs text-orange-100 mb-2">
                    कार्यालय का पता
                  </p>

                  <p className="text-sm leading-7 text-white/95">
                    9M, Gulistanpur, Tilapta Chowk,
                    <br />
                    Dadri, Uttar Pradesh - 201310
                  </p>
                </div>

              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Gulistanpur+Tilapta+Chowk+Dadri+Uttar+Pradesh+201310"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-yellow-200 mt-6 hover:text-white transition"
              >
                Google Maps पर देखें
                <ArrowUpRight size={15} />
              </a>

            </div>

            {/* Social Media */}
            <div className="lg:border-l border-white/20 lg:pl-8">

              <h3 className="text-lg font-extrabold mb-3">
                सोशल मीडिया से जुड़ें
              </h3>

              <p className="text-sm text-orange-100 leading-6 mb-6">
                हमारे साथ जुड़ें और सभी गतिविधियों की जानकारी प्राप्त करें।
              </p>

              <div className="flex items-center gap-3 flex-wrap">

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/satenderawana/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-11 h-11 rounded-xl bg-white text-pink-600 flex items-center justify-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                >
                  <InstagramIcon />
                </a>

                {/* Facebook */}
                <a
                  href="#"
                  aria-label="Facebook"
                  className="w-11 h-11 rounded-xl bg-white text-blue-600 flex items-center justify-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                >
                  <FacebookIcon />
                </a>

                {/* X */}
                <a
                  href="#"
                  aria-label="X"
                  className="w-11 h-11 rounded-xl bg-white text-black flex items-center justify-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                >
                  <XIcon />
                </a>

                {/* YouTube */}
                <a
                  href="#"
                  aria-label="YouTube"
                  className="w-11 h-11 rounded-xl bg-white text-red-600 flex items-center justify-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
                >
                  <YoutubeIcon />
                </a>

              </div>

              <div className="mt-7 inline-flex items-center gap-2 text-xs text-orange-100">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                जुड़े रहें, साथ बढ़ें।
              </div>

            </div>

          </div>

          {/* Bottom Divider */}
          <div className="border-t border-white/20 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">

            <p className="text-xs sm:text-sm text-orange-100 text-center">
              © {new Date().getFullYear()} सतेंद्र अवाना। सर्वाधिकार सुरक्षित।
            </p>

            <p className="text-xs text-orange-100">
              जनसेवा ही हमारा संकल्प है।
            </p>

          </div>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
