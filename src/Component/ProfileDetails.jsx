import React from "react";

import {
  UserRound,
  CalendarDays,
  Users,
  MapPin,
  GraduationCap,
  Trophy,
  ChevronRight,
  UsersRound,
  Map,
  BookOpen,
  BriefcaseBusiness,
} from "lucide-react";

const responsibilities = [
  {
    year: "2009 – 2017",
    position: "ABVP (Akhil Bhartiya Vidyarthi Parishad)",
  },
  {
    year: "2015 – 2016",
    position: "Delhi University (President)",
  },
  {
    year: "2017 – 2020",
    position: "State Executive Member, BJYM, UP",
  },
  {
    year: "2019",
    position: "Gangoh Bye-Election Co-incharge",
  },
  {
    year: "वर्तमान",
    position: "Vice President, BJYM, UP",
  },
];

function ProfileDetails() {
  return (
    <section className="w-full bg-white py-10 md:py-14 px-4 sm:px-6">

      <div className="max-w-7xl mx-auto">

        {/* Top Three Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

          {/* Personal Information */}
          <div className="lg:col-span-3 bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">

            <div className="flex items-center gap-3 mb-5 border-b border-orange-100 pb-4">
              <div className="w-11 h-11 rounded-xl bg-orange-600 flex items-center justify-center">
                <UserRound className="text-white" size={24} />
              </div>

              <h2 className="text-xl font-extrabold text-gray-900">
                व्यक्तिगत जानकारी
              </h2>
            </div>

            <div className="space-y-4">

              <div className="flex items-center gap-3">
                <CalendarDays className="text-orange-600 shrink-0" size={19} />
                <span className="text-sm font-bold text-gray-700">जन्म तिथि (D.O.B.)</span>
                <span className="text-sm font-semibold text-gray-900 ml-auto">21.03.1994</span>
              </div>

              <div className="flex items-center gap-3">
                <Users className="text-orange-600 shrink-0" size={19} />
                <span className="text-sm font-bold text-gray-700">श्रेणी (Category)</span>
                <span className="text-sm font-semibold text-gray-900 ml-auto">OBC</span>
              </div>

              <div className="flex items-center gap-3">
                <UserRound className="text-orange-600 shrink-0" size={19} />
                <span className="text-sm font-bold text-gray-700">जाति (Caste)</span>
                <span className="text-sm font-semibold text-gray-900 ml-auto">Gurjar</span>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="text-orange-600 shrink-0 mt-1" size={19} />
                <div>
                  <p className="text-sm font-bold text-gray-700">निवास स्थान</p>
                  <p className="text-sm font-semibold text-gray-900 mt-1">
                    गौतमबुद्ध नगर (उ.प्र.)
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Education */}
          <div className="lg:col-span-3 bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">

            <div className="flex items-center gap-3 mb-5 border-b border-orange-100 pb-4">
              <div className="w-11 h-11 rounded-xl bg-orange-600 flex items-center justify-center">
                <GraduationCap className="text-white" size={25} />
              </div>

              <h2 className="text-xl font-extrabold text-gray-900">
                शैक्षणिक योग्यता
              </h2>
            </div>

            <div className="space-y-5">

              <div className="flex gap-3">
                <span className="w-2 h-2 rounded-full bg-orange-600 mt-2 shrink-0"></span>
                <p className="text-sm font-semibold text-gray-800">
                  LL.B.
                </p>
              </div>

              <div className="flex gap-3">
                <span className="w-2 h-2 rounded-full bg-orange-600 mt-2 shrink-0"></span>
                <p className="text-sm font-semibold text-gray-800 leading-6">
                  B.A., Shaheed Bhagat Singh College, Delhi University
                </p>
              </div>

              <div className="flex gap-3">
                <span className="w-2 h-2 rounded-full bg-orange-600 mt-2 shrink-0"></span>
                <p className="text-sm font-semibold text-gray-800 leading-6">
                  D.A.V. Public School, Noida
                </p>
              </div>

            </div>
          </div>

          {/* Political Journey */}
          <div className="lg:col-span-6 bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">

            <div className="flex items-center gap-3 mb-5 border-b border-orange-100 pb-4">
              <div className="w-11 h-11 rounded-xl bg-orange-600 flex items-center justify-center">
                <Trophy className="text-white" size={24} />
              </div>

              <h2 className="text-xl font-extrabold text-gray-900">
                प्रमुख दायित्व व राजनीतिक सफर
              </h2>
            </div>

            <div className="relative pl-5">

              <div className="absolute left-[5px] top-2 bottom-3 w-[2px] bg-orange-200"></div>

              <div className="space-y-4">

                {responsibilities.map((item, index) => (
                  <div key={index} className="relative flex items-start gap-3 group">

                    <div className="absolute -left-5 top-1 w-3 h-3 rounded-full bg-orange-600 border-2 border-white ring-1 ring-orange-200"></div>

                    <span className="text-orange-700 text-sm font-extrabold min-w-[105px]">
                      {item.year}
                    </span>

                    <p className="text-sm font-semibold text-gray-800 flex-1 leading-5">
                      {item.position}
                    </p>

                    <ChevronRight size={17} className="text-gray-500 shrink-0" />
                  </div>
                ))}

              </div>
            </div>
          </div>

        </div>

        {/* Bottom Responsibility Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-5">

          {/* One Nation One Election */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition">

            <div className="w-14 h-14 shrink-0 rounded-full bg-orange-100 flex items-center justify-center">
              <UsersRound size={29} className="text-orange-600" />
            </div>

            <div>
              <h3 className="text-base font-extrabold text-orange-700 mb-1">
                One Nation One Election
              </h3>

              <p className="text-xs text-gray-700 leading-5 font-medium">
                Member, National Co-ordination team member.
              </p>
            </div>
          </div>

          {/* State Coordinator */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition">

            <div className="w-14 h-14 shrink-0 rounded-full bg-orange-100 flex items-center justify-center">
              <Map size={29} className="text-orange-600" />
            </div>

            <div>
              <h3 className="text-base font-extrabold text-orange-700 mb-1">
                Uttarakhand, Madhya Pradesh and Arunachal Pradesh
              </h3>

              <p className="text-xs text-gray-700 leading-5 font-medium">
                Coordinator (One Nation One Election)
              </p>
            </div>
          </div>

          {/* Other Responsibilities */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition">

            <div className="w-14 h-14 shrink-0 rounded-full bg-orange-100 flex items-center justify-center">
              <BookOpen size={29} className="text-orange-600" />
            </div>

            <div>
              <h3 className="text-base font-extrabold text-orange-700 mb-2">
                अन्य दायित्व
              </h3>

              <div className="grid grid-cols-2 gap-x-3 gap-y-2">
                <p className="text-xs text-gray-700 font-medium">
                  • District Sanyojak
                </p>
                <p className="text-xs text-gray-700 font-medium">
                  • Vidhayak Sanyojak
                </p>
                <p className="text-xs text-gray-700 font-medium col-span-2">
                  • State Joint Secretary | National Executive Member (till 2017)
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default ProfileDetails;