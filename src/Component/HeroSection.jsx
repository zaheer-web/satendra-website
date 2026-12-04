import React from "react";

import heroBanner from "../assets/hero-banner.jpeg";
import mobileBanner from "../assets/image.png";

import {
  Users,
  Sprout,
  Handshake,
  Target,
  HeartHandshake,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "जनसेवा",
    description: "सबका साथ, सबका विकास",
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    icon: Sprout,
    title: "विकास",
    description: "विकास के नए आयाम, विकसित भारत के लिए",
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    icon: Handshake,
    title: "संगठन",
    description: "मजबूत संगठन, सशक्त समाज",
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    icon: Target,
    title: "युवा शक्ति",
    description: "युवाओं के नेतृत्व से राष्ट्र निर्माण",
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
  {
    icon: HeartHandshake,
    title: "सामाजिक समरसता",
    description: "सभी वर्गों का सम्मान, सबका साथ",
    color: "text-orange-600",
    bg: "bg-orange-50",
  },
];

function HeroSection() {
  return (
    <section className="w-full bg-white">

      {/* Desktop Hero Banner */}
      <div className="hidden sm:block w-full h-[250px] md:h-[350px] lg:h-[420px] xl:h-[650px] overflow-hidden">
        <img
          src={heroBanner}
          alt="Satendra Awana Desktop Banner"
          className="w-full h-full object-fill"
        />
      </div>

      {/* Mobile Hero Banner */}
      <div className="block sm:hidden w-full h-auto overflow-hidden">
        <img
          src={mobileBanner}
          alt="Satendra Awana Mobile Banner"
          className="w-full h-auto object-contain"
        />
      </div>

      {/* Features Strip - Desktop and Tablet */}
      <div className="hidden md:block relative z-10 w-full px-3 sm:px-5 lg:px-8 -mt-1">

        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 bg-white rounded-xl shadow-lg border border-orange-100 overflow-hidden">

            {features.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group flex items-center gap-3 p-4 md:p-5 border-b md:border-b-0 lg:border-r last:border-r-0 border-gray-100 hover:bg-orange-50/50 transition duration-300"
                >

                  {/* Feature Icon */}
                  <div
                    className={`shrink-0 w-11 h-11 rounded-full ${item.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}
                  >
                    <Icon
                      size={23}
                      strokeWidth={1.8}
                      className={item.color}
                    />
                  </div>

                  {/* Feature Content */}
                  <div>

                    <h3 className="text-sm md:text-base font-medium text-gray-900 mb-1">
                      {item.title}
                    </h3>

                    <p className="text-[11px] md:text-xs text-gray-600 font-normal leading-relaxed">
                      {item.description}
                    </p>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}

export default HeroSection;