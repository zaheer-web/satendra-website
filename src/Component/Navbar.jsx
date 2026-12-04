import React, { useState } from "react";
import { Menu, X, ChevronRight } from "lucide-react";

const navItems = [
  { name: "होम", id: "home" },
  { name: "परिचय", id: "about" },
  { name: "राजनीतिक सफर", id: "political-journey" },
  { name: "गतिविधियां", id: "activities" },
  { name: "आगामी कार्यक्रम", id: "events" },
  { name: "संपर्क", id: "contact" },
];

function Navbar() {
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavigation = (id) => {
    setActive(id);
    setMenuOpen(false);

    const section = document.getElementById(id);

    if (section) {
      const headerOffset = window.innerWidth >= 768 ? 220 : 190;

      const elementPosition =
        section.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({
        top: elementPosition - headerOffset,
        behavior: "smooth",
      });
    }
  };

  return (
   <nav className="w-full bg-white/95 backdrop-blur-md border-b border-orange-100 shadow-[0_4px_20px_rgba(0,0,0,0.06)] lg:sticky lg:top-0 z-40">   <div className="max-w-[1600px] mx-auto px-4 sm:px-6">

        <div className="flex items-center justify-between min-h-[62px]">

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-center gap-2 xl:gap-3 w-full">

            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`group relative cursor-pointer whitespace-nowrap px-4 xl:px-5 py-2.5 rounded-full text-sm xl:text-[15px] font-medium tracking-wide transition-all duration-300 ease-out hover:-translate-y-0.5 ${
                  active === item.id
                    ? "bg-gradient-to-r from-orange-700 to-orange-500 text-white shadow-[0_5px_15px_rgba(234,88,12,0.25)]"
                    : "text-gray-700 hover:text-orange-700 hover:bg-orange-50"
                }`}
              >
                {item.name}

                {active !== item.id && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-orange-500 rounded-full transition-all duration-300 group-hover:w-1/2" />
                )}
              </button>
            ))}

          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden w-full items-center justify-between py-2">

            <div className="flex items-center gap-2">
              <span className="w-1 h-6 rounded-full bg-orange-600" />

              <span className="text-gray-800 font-medium text-base tracking-wide">
                मुख्य मेन्यू
              </span>
            </div>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-700 text-white shadow-md hover:shadow-lg hover:scale-105 active:scale-95 cursor-pointer transition-all duration-300"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

          </div>

        </div>

        {/* Mobile Dropdown */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            menuOpen
              ? "max-h-[600px] opacity-100 pb-4"
              : "max-h-0 opacity-0"
          }`}
        >

          <div className="flex flex-col gap-1.5 border-t border-orange-100 pt-3">

            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`group flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-medium text-left cursor-pointer transition-all duration-300 ${
                  active === item.id
                    ? "bg-gradient-to-r from-orange-700 to-orange-500 text-white shadow-md"
                    : "text-gray-700 hover:bg-orange-50 hover:text-orange-700 hover:translate-x-1"
                }`}
              >
                <span>{item.name}</span>

                <ChevronRight
                  size={17}
                  className={`transition-transform duration-300 group-hover:translate-x-1 ${
                    active === item.id
                      ? "text-white"
                      : "text-orange-500"
                  }`}
                />
              </button>
            ))}

          </div>

        </div>

      </div>

      {/* Bottom Accent Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-green-700 via-white to-orange-600 opacity-80" />

    </nav>
  );
}

export default Navbar;