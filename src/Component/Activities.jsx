import React from "react";

import {
  CalendarDays,
  Video,
  Play,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

// Activity Images
import activity1 from "../assets/hero-banner.png";
import activity2 from "../assets/hero-banner.png";
import activity3 from "../assets/hero-banner.png";
import activity4 from "../assets/hero-banner.png";
import activity5 from "../assets/hero-banner.png";
import activity6 from "../assets/hero-banner.png";

// Video Thumbnails
import videoMain from "../assets/hero-banner.png";
import video1 from "../assets/hero-banner.png";
import video2 from "../assets/hero-banner.png";
import video3 from "../assets/hero-banner.png";

const INSTAGRAM_URL =
  "https://www.instagram.com/satenderawana/?hl=en";

// All Activities
const activities = [
  { image: activity1, title: "जनसंवाद कार्यक्रम" },
  { image: activity2, title: "संगठन बैठक" },
  { image: activity3, title: "जनसेवा कार्यक्रम" },
  { image: activity4, title: "जनता से मुलाकात" },
  { image: activity5, title: "सामाजिक कार्यक्रम" },
  { image: activity6, title: "कार्यकर्ता सम्मेलन" },
];

// Video Gallery
const videos = [
  {
    image: videoMain,
    title: "जनसंवाद – बर्दी",
    duration: "06:24",
    url: "https://www.youtube.com/",
  },
  {
    image: video1,
    title: "BJP कार्यकर्ताओं के साथ संगठनात्मक बैठक",
    duration: "04:12",
    url: "https://www.youtube.com/",
  },
  {
    image: video2,
    title: "युवा संवाद एवं रोजगार जागरूकता",
    duration: "05:36",
    url: "https://www.youtube.com/",
  },
  {
    image: video3,
    title: "विकास कार्यों की समीक्षा बैठक",
    duration: "07:08",
    url: "https://www.youtube.com/",
  },
];

function Activities() {
  return (
    <section className="w-full bg-white py-8 md:py-12 px-3 sm:px-5 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

          {/* ACTIVITIES SECTION */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-orange-100 p-3 sm:p-4 shadow-sm">

            {/* Heading */}
            <div className="flex items-center gap-2 mb-4">
              <CalendarDays
                size={25}
                className="text-orange-600"
              />

              <h2 className="text-xl sm:text-2xl font-extrabold text-orange-800">
                दैनिक गतिविधियां
                <span className="text-sm ml-1 font-bold">
                  (Daily Events)
                </span>
              </h2>
            </div>

            {/* Activity Image Grid */}
            <div className="grid grid-cols-2 gap-3 h-[280px] sm:h-[340px]">

              {/* Large Image */}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group overflow-hidden rounded-xl h-full"
              >
                <img
                  src={activities[0].image}
                  alt={activities[0].title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <span className="text-white text-xs sm:text-sm font-bold">
                    {activities[0].title}
                  </span>

                  <ExternalLink
                    size={17}
                    className="text-white shrink-0"
                  />
                </div>
              </a>

              {/* Four Small Images */}
              <div className="grid grid-cols-2 grid-rows-2 gap-2">
                {activities.slice(1, 5).map((item, index) => (
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={index}
                    className="relative group overflow-hidden rounded-lg"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition"></div>

                    <div className="absolute bottom-1.5 left-2 right-2">
                      <p className="text-white text-[10px] sm:text-xs font-bold drop-shadow-md line-clamp-2">
                        {item.title}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* View All Activities */}
            <div className="flex justify-center mt-4">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-orange-600 text-orange-700 hover:bg-orange-600 hover:text-white px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all duration-300"
              >
                सभी गतिविधियां देखें
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* VIDEO GALLERY */}
          <div className="lg:col-span-6 bg-white rounded-2xl border border-orange-100 p-3 sm:p-4 shadow-sm">

            {/* Video Heading */}
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <Video
                  size={25}
                  className="text-orange-600"
                />

                <h2 className="text-xl sm:text-2xl font-extrabold text-orange-800">
                  वीडियो गैलरी
                </h2>
              </div>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-600 text-xs sm:text-sm font-bold flex items-center gap-1 hover:text-orange-800 shrink-0"
              >
                सभी वीडियो देखें
                <ArrowRight size={15} />
              </a>
            </div>

            {/* Video Layout */}
            <div className="grid grid-cols-2 gap-3 h-[280px] sm:h-[340px]">

              {/* Main Video */}
              <a
                href={videos[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative group overflow-hidden rounded-xl h-full"
              >
                <img
                  src={videos[0].image}
                  alt={videos[0].title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition"></div>

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-xl group-hover:scale-110 transition">
                    <Play
                      size={26}
                      className="text-orange-600 fill-orange-600 ml-1"
                    />
                  </div>
                </div>

                {/* Video Title */}
                <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="text-white font-bold text-sm sm:text-base">
                    {videos[0].title}
                  </h3>
                </div>

                {/* Duration */}
                <span className="absolute bottom-3 right-3 bg-black/75 text-white text-[10px] font-bold px-2 py-1 rounded">
                  {videos[0].duration}
                </span>
              </a>

              {/* Small Videos */}
              <div className="grid grid-rows-3 gap-2">
                {videos.slice(1).map((video, index) => (
                  <a
                    key={index}
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex gap-2 overflow-hidden rounded-lg border border-gray-100 hover:border-orange-300 hover:shadow-md transition group"
                  >
                    {/* Thumbnail */}
                    <div className="relative w-[45%] shrink-0 overflow-hidden">
                      <img
                        src={video.image}
                        alt={video.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                      />

                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-7 h-7 rounded-full bg-white/90 flex items-center justify-center">
                          <Play
                            size={14}
                            className="text-orange-600 fill-orange-600 ml-0.5"
                          />
                        </div>
                      </div>

                      <span className="absolute bottom-1 right-1 bg-black/75 text-white text-[9px] px-1 rounded">
                        {video.duration}
                      </span>
                    </div>

                    {/* Video Information */}
                    <div className="flex-1 flex items-center p-1.5 min-w-0">
                      <h3 className="text-[10px] sm:text-xs font-bold text-gray-800 leading-4 line-clamp-3 group-hover:text-orange-700 transition">
                        {video.title}
                      </h3>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Activities;