import React from "react";
import { Quote, ArrowRight } from "lucide-react";
import aboutImage from "../assets/hero-banner.png";

function AboutIntro() {
  return (
    <section className="w-full bg-white py-10 md:py-14 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center">

          {/* Left Image */}
          <div className="lg:col-span-4">
            <div className="relative overflow-hidden rounded-2xl h-[280px] sm:h-[350px] lg:h-[320px]">
              <img
                src={aboutImage}
                alt="सतेंद्र अवाना"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Center Introduction */}
          <div className="lg:col-span-5">

            <span className="inline-block text-gray-800 font-bold text-lg mb-1">
              परिचय
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-orange-700 mb-4">
              सतेंद्र अवाना
            </h2>

            <p className="text-gray-700 text-sm sm:text-base leading-7 font-medium text-justify">
              मैं समाज सेवा, सामाजिक एकता एवं जनहित के लिए समर्पित
              कार्यकर्ता हूँ। मेरा उद्देश्य संगठन की शक्ति, युवाओं की
              ऊर्जा और जनसहयोग के माध्यम से क्षेत्र का विकास करना है।
              विधानसभा क्षेत्र का सतत विकास, सामाजिक समरसता और
              जनकल्याण के लिए निरंतर कार्य करना ही मेरा संकल्प है।
            </p>

            <button className="mt-5 inline-flex items-center gap-2 bg-gradient-to-r from-orange-700 to-orange-500 hover:from-orange-800 hover:to-orange-600 text-white font-bold text-sm sm:text-base px-6 py-3 rounded-full shadow-md transition-all duration-300 hover:-translate-y-1">
              विस्तृत जीवन परिचय देखें
              <ArrowRight size={18} />
            </button>

          </div>

          {/* Right Quote Card */}
          <div className="lg:col-span-3">

            <div className="relative h-full min-h-[250px] bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 sm:p-7 border border-orange-100 flex flex-col justify-center">

              <Quote
                size={45}
                strokeWidth={3}
                className="text-orange-600 fill-orange-600 mb-3 rotate-180"
              />

              <p className="text-gray-800 text-base sm:text-lg font-bold leading-8">
                मेरा संकल्प है - क्षेत्र के विकास, युवाओं के सशक्तिकरण
                और समाज के हर वर्ग के कल्याण के लिए निरंतर कार्य करना।
              </p>

              <div className="mt-5 text-right">
                <span className="text-orange-700 text-lg font-extrabold">
                  – सतेंद्र अवाना
                </span>
              </div>

              {/* Decorative Quote */}
              <div className="absolute top-3 right-5 text-orange-200 text-7xl font-serif opacity-40">
                ”
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default AboutIntro;