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
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav className="w-full bg-white border-b border-gray-100 shadow-sm sticky top-[78px] z-40">

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6">

        <div className="flex items-center justify-between min-h-[58px]">

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-center gap-1.5 xl:gap-3 w-full">

            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`relative whitespace-nowrap px-3 xl:px-4 py-2.5 rounded-full text-sm xl:text-base font-bold transition-all duration-300 ${
                  active === item.id
                    ? "bg-gradient-to-r from-orange-600 to-orange-500 text-white shadow-md"
                    : "text-gray-800 hover:text-orange-600 hover:bg-orange-50"
                }`}
              >
                {item.name}
              </button>
            ))}

          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden w-full items-center justify-between">

            <span className="text-orange-700 font-extrabold text-lg">
              मुख्य मेन्यू
            </span>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-lg bg-orange-600 text-white hover:bg-orange-700 transition"
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>

          </div>

        </div>

        {/* Mobile Dropdown */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            menuOpen
              ? "max-h-[600px] opacity-100 pb-4"
              : "max-h-0 opacity-0"
          }`}
        >

          <div className="flex flex-col gap-1 border-t border-orange-100 pt-3">

            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-bold text-left transition ${
                  active === item.id
                    ? "bg-orange-600 text-white"
                    : "text-gray-800 hover:bg-orange-50 hover:text-orange-700"
                }`}
              >
                {item.name}

                <ChevronRight size={17} />
              </button>
            ))}

          </div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;