import React, { useState } from "react";

import {
  Phone,
  Mail,
  MapPin,
  Send,
  User,
  MessageSquare,
  Clock,
} from "lucide-react";

// Instagram SVG Icon
const InstagramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className="w-5 h-5"
    stroke="currentColor"
    strokeWidth="2"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="18" cy="6" r="1" fill="currentColor" />
  </svg>
);

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact Form Data:", formData);

    alert("आपका संदेश सफलतापूर्वक दर्ज हो गया है!");

    setFormData({
      name: "",
      phone: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      className="w-full bg-gradient-to-b from-orange-50/60 to-white py-12 md:py-16 px-4 sm:px-6 scroll-mt-36"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-10">

          <span className="inline-block bg-orange-100 text-orange-700 px-5 py-2 rounded-full text-sm font-bold mb-3">
            हमसे जुड़ें
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900">
            जनसंपर्क <span className="text-orange-600">करें</span>
          </h2>

          <p className="text-gray-600 text-sm sm:text-base mt-4 max-w-2xl mx-auto leading-7">
            आपके सुझाव, समस्याएं और विचार हमारे लिए महत्वपूर्ण हैं।
            हमसे जुड़ें और अपने क्षेत्र के विकास में भागीदार बनें।
          </p>

          <div className="w-20 h-1 bg-orange-600 rounded-full mx-auto mt-5"></div>

        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">

          {/* Left Contact Information */}
          <div className="lg:col-span-4 bg-gradient-to-br from-orange-700 via-orange-600 to-orange-500 rounded-2xl p-6 sm:p-8 text-white shadow-lg">

            <h3 className="text-2xl font-extrabold mb-3">
              संपर्क जानकारी
            </h3>

            <p className="text-white/85 text-sm leading-7 mb-9">
              किसी भी जानकारी, सुझाव या सहायता के लिए हमसे संपर्क करें।
              आपकी बात हमारे लिए महत्वपूर्ण है।
            </p>

            {/* Phone */}
            <a
              href="tel:+919718800830"
              className="flex items-center gap-4 mb-7 group"
            >
              <div className="w-12 h-12 shrink-0 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition">
                <Phone size={22} />
              </div>

              <div>
                <p className="text-xs text-white/75 mb-1">
                  फोन नंबर
                </p>

                <p className="font-bold text-sm sm:text-base">
                  +91 9718800830
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href="mailto:satendraawanabjp@gmail.com"
              className="flex items-center gap-4 mb-7 group"
            >
              <div className="w-12 h-12 shrink-0 bg-white/20 rounded-xl flex items-center justify-center group-hover:bg-white/30 transition">
                <Mail size={22} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-white/75 mb-1">
                  ईमेल
                </p>

                <p className="font-bold text-sm break-all">
                  satendraawanabjp@gmail.com
                </p>
              </div>
            </a>

            {/* Address */}
            <div className="flex items-center gap-4 mb-7">

              <div className="w-12 h-12 shrink-0 bg-white/20 rounded-xl flex items-center justify-center">
                <MapPin size={22} />
              </div>

              <div>
                <p className="text-xs text-white/75 mb-1">
                  कार्यालय का पता
                </p>

                <p className="font-bold text-sm leading-6">
                  9M, Gulistanpur, Tilapta Chowk,
                  Dadri, Uttar Pradesh - 201310
                </p>
              </div>

            </div>

            {/* Working Hours */}
            <div className="flex items-center gap-4 mb-9">

              <div className="w-12 h-12 shrink-0 bg-white/20 rounded-xl flex items-center justify-center">
                <Clock size={22} />
              </div>

              <div>
                <p className="text-xs text-white/75 mb-1">
                  संपर्क समय
                </p>

                <p className="font-bold text-sm">
                  सुबह 10:00 बजे - शाम 6:00 बजे
                </p>
              </div>

            </div>

            {/* Instagram */}
            <div className="border-t border-white/30 pt-6">

              <p className="text-sm font-bold mb-4">
                सोशल मीडिया पर जुड़ें
              </p>

              <a
                href="https://www.instagram.com/satenderawana/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-white text-orange-700 px-5 py-3 rounded-full font-bold text-sm hover:bg-orange-50 hover:scale-105 transition"
              >
                <InstagramIcon />
                Instagram पर जुड़ें
              </a>

            </div>

          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-8 bg-white border border-orange-100 rounded-2xl p-5 sm:p-8 md:p-10 shadow-sm">

            <div className="mb-7">

              <h3 className="text-2xl font-extrabold text-gray-900">
                अपना संदेश भेजें
              </h3>

              <p className="text-sm text-gray-500 mt-2">
                नीचे दी गई जानकारी भरें। हम आपसे संपर्क करने का प्रयास करेंगे।
              </p>

            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                {/* Name */}
                <div>

                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    आपका नाम *
                  </label>

                  <div className="relative">

                    <User
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500"
                    />

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="अपना नाम लिखें"
                      required
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition text-sm"
                    />

                  </div>

                </div>

                {/* Phone */}
                <div>

                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    मोबाइल नंबर *
                  </label>

                  <div className="relative">

                    <Phone
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500"
                    />

                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="मोबाइल नंबर लिखें"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      required
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition text-sm"
                    />

                  </div>

                </div>

              </div>

              {/* Email & Subject */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                {/* Email */}
                <div>

                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    ईमेल एड्रेस
                  </label>

                  <div className="relative">

                    <Mail
                      size={18}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-orange-500"
                    />

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="अपना ईमेल लिखें"
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition text-sm"
                    />

                  </div>

                </div>

                {/* Subject */}
                <div>

                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    विषय *
                  </label>

                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition text-sm text-gray-700"
                  >
                    <option value="">विषय चुनें</option>
                    <option value="जनसमस्या">जनसमस्या</option>
                    <option value="सुझाव">सुझाव</option>
                    <option value="शिकायत">शिकायत</option>
                    <option value="सहयोग">सहयोग</option>
                    <option value="अन्य">अन्य</option>
                  </select>

                </div>

              </div>

              {/* Message */}
              <div>

                <label className="block text-sm font-bold text-gray-700 mb-2">
                  आपका संदेश *
                </label>

                <div className="relative">

                  <MessageSquare
                    size={18}
                    className="absolute left-4 top-4 text-orange-500"
                  />

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="अपनी समस्या, सुझाव या संदेश विस्तार से लिखें..."
                    rows="5"
                    required
                    className="w-full pl-11 pr-4 py-4 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-100 outline-none transition text-sm resize-none"
                  />

                </div>

              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-gradient-to-r from-orange-700 to-orange-500 hover:from-orange-800 hover:to-orange-600 text-white font-bold px-8 py-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                संदेश भेजें
                <Send size={18} />
              </button>

              <p className="text-xs text-gray-400">
                * निशान वाले सभी फील्ड भरना अनिवार्य है।
              </p>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;