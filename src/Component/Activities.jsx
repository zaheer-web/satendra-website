import React, { useState, useEffect } from "react";

import {
  X,
  Image as ImageIcon,
  ExternalLink,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
} from "lucide-react";

// Custom Instagram Icon
const InstagramIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);

const INSTAGRAM_URL =
  "https://www.instagram.com/satenderawana/";

// Existing Project Images
import activity1 from "../assets/auncle.jpeg";
import activity2 from "../assets/a1.jpg";
import activity3 from "../assets/a2.jpg";
import activity4 from "../assets/a3.jpg";
import activity5 from "../assets/a4.jpg";

// Gallery Images
const activities = [
  {
    id: 1,
    image: activity1,
    title: "जनसंवाद कार्यक्रम",
    caption:
      "जनता के बीच रहकर उनकी समस्याओं को सुनना और समाधान के लिए निरंतर प्रयास करना।",
  },
  {
    id: 2,
    image: activity2,
    title: "संगठन बैठक",
    caption:
      "संगठन की मजबूती और बेहतर कार्ययोजना के लिए कार्यकर्ताओं के साथ बैठक।",
  },
  {
    id: 3,
    image: activity3,
    title: "जनसेवा कार्यक्रम",
    caption:
      "जनसेवा ही हमारा संकल्प है। समाज के हर वर्ग तक पहुंचने का प्रयास।",
  },
  {
    id: 4,
    image: activity4,
    title: "जनता से मुलाकात",
    caption:
      "क्षेत्र के लोगों से मुलाकात और उनकी समस्याओं पर चर्चा।",
  },
  {
    id: 5,
    image: activity5,
    title: "सामाजिक कार्यक्रम",
    caption:
      "सामाजिक कार्यक्रमों में सहभागिता और समाज के प्रति अपनी जिम्मेदारी निभाना।",
  },
];

function Activities() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [likedPosts, setLikedPosts] = useState([]);

  // Escape key to close image
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Like Button
  const toggleLike = (id) => {
    setLikedPosts((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  return (
    <>
      <section
        id="gallery"
        className="w-full bg-[#fafafa] py-12 md:py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">

          {/* Section Heading */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">

            <div>
              <div className="flex items-center gap-2 text-orange-600 mb-2">
                <ImageIcon size={22} />

                <span className="text-sm font-bold uppercase tracking-wider">
                  Photo Gallery
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
                हमारी{" "}
                <span className="text-orange-600">
                  गतिविधियां
                </span>
              </h2>

              <p className="text-gray-500 mt-2 text-sm sm:text-base">
                जनसेवा, कार्यक्रमों और सामाजिक गतिविधियों की झलकियां।
              </p>
            </div>

            {/* Instagram Button */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white px-5 py-3 rounded-full text-sm font-bold transition-all shadow-md"
            >
              <InstagramIcon size={18} />
              Instagram पर देखें
              <ExternalLink size={15} />
            </a>
          </div>

          {/* Instagram Posts Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">

            {activities.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300"
              >

                {/* Instagram Post Header */}
                <div className="flex items-center justify-between px-3 py-3">

                  <div className="flex items-center gap-2 min-w-0">

                    {/* Profile Image */}
                    <div className="w-9 h-9 rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 shrink-0">
                      <img
                        src={item.image}
                        alt="Profile"
                        className="w-full h-full object-cover rounded-full border-2 border-white"
                      />
                    </div>

                    {/* Username */}
                    <div className="min-w-0">
                      <h3 className="text-xs font-bold text-gray-900 truncate">
                        satenderawana
                      </h3>

                      <p className="text-[10px] text-gray-500">
                        Satendra Awana
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="text-gray-700 hover:text-black"
                    aria-label="More options"
                  >
                    <MoreHorizontal size={21} />
                  </button>
                </div>

                {/* Post Image */}
                <button
                  type="button"
                  onClick={() => setSelectedImage(item)}
                  className="relative w-full aspect-square overflow-hidden bg-gray-100 block"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute inset-0 bg-black/0 hover:bg-black/5 transition-all" />
                </button>

                {/* Instagram Action Icons */}
                <div className="px-3 pt-3 pb-1 flex items-center justify-between">

                  <div className="flex items-center gap-3">

                    {/* Like */}
                    <button
                      type="button"
                      onClick={() => toggleLike(item.id)}
                      className={`transition-transform hover:scale-110 ${
                        likedPosts.includes(item.id)
                          ? "text-red-500"
                          : "text-gray-900"
                      }`}
                      aria-label="Like post"
                    >
                      <Heart
                        size={21}
                        fill={
                          likedPosts.includes(item.id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>

                    {/* Comment */}
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-900 hover:text-gray-500"
                      aria-label="Comment"
                    >
                      <MessageCircle size={21} />
                    </a>

                    {/* Share */}
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-900 hover:text-gray-500"
                      aria-label="Share"
                    >
                      <Send size={20} />
                    </a>
                  </div>

                  {/* Bookmark */}
                  <button
                    type="button"
                    onClick={() => setSelectedImage(item)}
                    className="text-gray-900 hover:text-orange-600"
                    aria-label="View image"
                  >
                    <Bookmark size={21} />
                  </button>
                </div>

                {/* Post Caption */}
                <div className="px-3 pt-2 pb-4">

                  {/* Like Count */}
                  <p className="text-xs font-bold text-gray-900 mb-2">
                    {likedPosts.includes(item.id)
                      ? "You liked this post"
                      : "Like this post"}
                  </p>

                  {/* Caption */}
                  <p className="text-xs text-gray-800 leading-5">
                    <span className="font-bold mr-1">
                      satenderawana
                    </span>

                    {item.caption}
                  </p>

                  {/* Hashtags */}
                  <p className="text-[11px] text-blue-600 mt-2 leading-5">
                    #SatendraAwana #JanSeva #PublicService
                  </p>

                  {/* View Post */}
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[10px] text-gray-400 hover:text-orange-600 mt-2 inline-block"
                  >
                    View Instagram Profile
                  </a>
                </div>

              </article>
            ))}

          </div>
        </div>
      </section>

      {/* Fullscreen Image Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-3 sm:p-6"
          onClick={() => setSelectedImage(null)}
        >

          {/* Close Button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full transition"
            aria-label="Close image"
          >
            <X size={25} />
          </button>

          {/* Selected Image */}
          <div
            className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />

            <div className="text-center mt-4">
              <p className="text-white font-bold">
                {selectedImage.title}
              </p>

              <p className="text-gray-300 text-sm mt-1">
                {selectedImage.caption}
              </p>
            </div>
          </div>

        </div>
      )}
    </>
  );
}

export default Activities;