import React from "react";

import {
  CalendarDays,
  Clock,
  MapPin,
  Newspaper,
  Navigation,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

// News Images
import news1 from "../assets/hero-banner.png";
import news2 from "../assets/hero-banner.png";

const events = [
  {
    day: "05",
    month: "दिसंबर",
    title: "जनसंवाद कार्यक्रम",
    location: "दादरी, गौतमबुद्ध नगर",
    time: "सुबह 11:00 बजे",
  },
  {
    day: "10",
    month: "दिसंबर",
    title: "युवा संवाद एवं रोजगार जागरूकता",
    location: "विसरख, दादरी विधानसभा",
    time: "दोपहर 02:00 बजे",
  },
];

const news = [
  {
    image: news1,
    title: "दादरी विधानसभा क्षेत्र में विकास कार्यों की समीक्षा बैठक संपन्न",
    date: "28 अक्टूबर, 2026",
  },
  {
    image: news2,
    title: "BJP कार्यकर्ताओं के साथ संगठनात्मक बैठक, आगामी कार्यक्रमों पर चर्चा",
    date: "20 अक्टूबर, 2026",
  },
];

const ADDRESS =
  "9M, Gulistanpur, Tilanta Chowk, Dadri, Uttar Pradesh - 201310";

const MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(ADDRESS);

function EventsNewsLocation() {
  return (
    <section className="w-full bg-white py-10 md:py-14 px-4 sm:px-6">

      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">

          {/* ================= UPCOMING EVENTS ================= */}

          <div className="lg:col-span-4 bg-white border border-orange-100 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-all">

            {/* Heading */}
            <div className="flex items-center justify-between gap-2 mb-5">

              <div className="flex items-center gap-2">

                <CalendarDays
                  size={27}
                  strokeWidth={2.5}
                  className="text-orange-600 shrink-0"
                />

                <h2 className="text-xl sm:text-2xl font-extrabold text-orange-900">
                  आगामी कार्यक्रम
                </h2>

              </div>

              <a
                href="#all-events"
                className="flex items-center gap-1 text-orange-600 text-xs sm:text-sm font-bold hover:text-orange-800 whitespace-nowrap"
              >
                सभी कार्यक्रम देखें
                <ArrowRight size={15} />
              </a>

            </div>

            {/* Event List */}
            <div className="space-y-3">

              {events.map((event, index) => (

                <div
                  key={index}
                  className="flex items-center gap-3 bg-gradient-to-r from-orange-50 to-white border border-orange-100 rounded-xl p-3 hover:border-orange-300 transition-all"
                >

                  {/* Date */}
                  <div className="shrink-0 w-[75px] h-[75px] bg-orange-100 rounded-xl flex flex-col items-center justify-center">

                    <span className="text-3xl font-extrabold text-orange-600 leading-none">
                      {event.day}
                    </span>

                    <span className="text-sm font-bold text-gray-800 mt-1">
                      {event.month}
                    </span>

                  </div>

                  {/* Event Details */}
                  <div className="min-w-0 flex-1">

                    <h3 className="text-sm sm:text-base font-extrabold text-gray-900 mb-2 leading-5">
                      {event.title}
                    </h3>

                    <div className="flex items-center gap-1.5 mb-1">

                      <MapPin
                        size={15}
                        className="text-orange-600 shrink-0"
                      />

                      <p className="text-xs sm:text-sm text-gray-700 font-medium">
                        {event.location}
                      </p>

                    </div>

                    <div className="flex items-center gap-1.5">

                      <Clock
                        size={15}
                        className="text-orange-600 shrink-0"
                      />

                      <p className="text-xs sm:text-sm text-gray-700 font-medium">
                        {event.time}
                      </p>

                    </div>

                  </div>

                </div>

              ))}

            </div>

            {/* All Events Button */}
            <div className="mt-4 text-center">

              <a
                href="#all-events"
                className="inline-flex items-center gap-2 border border-orange-600 text-orange-700 hover:bg-orange-600 hover:text-white px-5 py-2 rounded-full text-sm font-bold transition-all"
              >
                सभी कार्यक्रम देखें
                <ArrowRight size={16} />
              </a>

            </div>

          </div>


          {/* ================= LATEST NEWS ================= */}

          <div className="lg:col-span-5 bg-white border border-orange-100 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-all">

            {/* Heading */}
            <div className="flex items-center justify-between gap-2 mb-5">

              <div className="flex items-center gap-2">

                <Newspaper
                  size={27}
                  strokeWidth={2.5}
                  className="text-orange-600 shrink-0"
                />

                <h2 className="text-xl sm:text-2xl font-extrabold text-orange-900">
                  ताजा समाचार
                </h2>

              </div>

              <a
                href="#all-news"
                className="flex items-center gap-1 text-orange-600 text-xs sm:text-sm font-bold hover:text-orange-800 whitespace-nowrap"
              >
                सभी समाचार देखें
                <ArrowRight size={15} />
              </a>

            </div>

            {/* News List */}
            <div className="space-y-4">

              {news.map((item, index) => (

                <a
                  href="#all-news"
                  key={index}
                  className="flex flex-col sm:flex-row gap-3 group"
                >

                  {/* News Image */}
                  <div className="w-full sm:w-[135px] h-[135px] sm:h-[105px] shrink-0 overflow-hidden rounded-xl">

                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />

                  </div>

                  {/* News Content */}
                  <div className="flex flex-col justify-center flex-1">

                    <h3 className="text-sm sm:text-base font-extrabold text-gray-900 leading-6 group-hover:text-orange-700 transition-colors">
                      {item.title}
                    </h3>

                    <div className="flex items-center gap-2 mt-3">

                      <CalendarDays
                        size={16}
                        className="text-orange-600 shrink-0"
                      />

                      <span className="text-xs sm:text-sm font-semibold text-gray-600">
                        {item.date}
                      </span>

                    </div>

                  </div>

                </a>

              ))}

            </div>

            {/* All News Button */}
            <div className="mt-5 pt-3 border-t border-orange-100">

              <a
                href="#all-news"
                className="flex items-center justify-center gap-2 text-orange-700 font-bold text-sm hover:text-orange-900 transition"
              >
                सभी समाचार पढ़ें
                <ArrowRight size={17} />
              </a>

            </div>

          </div>


          {/* ================= LOCATION ================= */}

          <div className="lg:col-span-3 bg-white border border-orange-100 rounded-2xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-all">

            {/* Heading */}
            <div className="flex items-center gap-2 mb-4">

              <MapPin
                size={28}
                strokeWidth={2.5}
                className="text-orange-600 shrink-0"
              />

              <h2 className="text-xl sm:text-2xl font-extrabold text-orange-900">
                हमारा स्थान
                <span className="text-sm font-bold ml-1">
                  (Location)
                </span>
              </h2>

            </div>

            {/* Map */}
            <div className="w-full h-[155px] rounded-xl overflow-hidden border border-orange-100">

              <iframe
                title="Satendra Awana Location"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  ADDRESS
                )}&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />

            </div>

            {/* Address */}
            <div className="text-center mt-4">

              <p className="text-sm sm:text-base text-gray-800 font-bold leading-6">
                9M, Gulistanpur, Tilanta Chowk,
                Dadri, Uttar Pradesh - 201310
              </p>

            </div>

            {/* Direction Button */}
            <div className="flex justify-center mt-4">

              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-700 to-orange-500 hover:from-orange-800 hover:to-orange-600 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-md hover:shadow-lg transition-all duration-300"
              >
                रूट देखें
                <Navigation size={16} />
                <ExternalLink size={14} />
              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default EventsNewsLocation;