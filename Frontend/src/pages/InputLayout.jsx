import { useState, useEffect } from "react";
import DestinationSearch from "../Components/DestinationSearch";
import {
  Calendar,
  Users,
  Briefcase,
  Hotel,
  Bed,
  Heart,
  MessageSquare,
} from "lucide-react";

import { assets } from '../assets/assets';

const PRIMARY = "from-cyan-300 to-teal-500";
const CARD_BG = "bg-black/10 backdrop-blur-lg";
const INPUT_STYLE =
  "w-full px-5 py-4 text-black placeholder-gray-300 border border-white/20 rounded-xl bg-white/5 shadow-inner focus:ring-4 focus:ring-lime-400/40 transition";
const LABEL_STYLE =
  "absolute -top-2 left-4 text-xs font-semibold text-cyan-300 bg-\[#0b2530\] px-1 rounded-full z-10";

const sliderImages = [assets.pexel, assets.trip, assets.best];

export default function LuxuryTripLayout() {
  const [current, setCurrent] = useState(0);
  const [destination, setDestination] = useState("");
  const [startPoint, setStartPoint] = useState("");
  const [formData, setFormData] = useState({
    startDate: "",
    endDate: "",
    children: "",
    adults: "",
    baggage: "",
    hotelType: "",
    accommodationType: "",
    interests: [],
    additionalNotes: "",
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % sliderImages.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleInterestToggle = (tag) =>
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(tag)
        ? prev.interests.filter((i) => i !== tag)
        : [...prev.interests, tag],
    }));

  const interestTags = [
    "Culture & History",
    "Adventure Sports",
    "Fine Dining",
    "Spa & Wellness",
    "Nature Trips",
    "Shopping",
  ];

  return (
    <div className="w-full min-h-screen bg-\[#0b2530\] flex items-center justify-center p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 w-full max-w-7xl rounded-2xl overflow-hidden shadow-2xl">
        {/* LEFT SIDE – IMAGE SLIDER */}
        <div
          className="relative h-96 lg:h-auto bg-cover bg-center transition-all duration-700"
          style={{ backgroundImage: `url(${sliderImages[current]})` }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute bottom-10 left-10 text-white max-w-sm animate-fadeIn">
            <h1 className="text-4xl font-extrabold mb-3 drop-shadow-xl">Create Your Luxury Journey</h1>
            <p className="text-sm opacity-80">
              Personalized luxury itineraries, curated stays & seamless planning crafted for you.
            </p>
            <div className="text-xs mt-4 opacity-70">© 2024 Vasto Travels — All rights reserved.</div>
          </div>
        </div>

        {/* RIGHT SIDE – FULL FORM */}
        <div className={`p-10 ${CARD_BG} backdrop-blur-xl text-white`}>          
          {/* Start + Destination */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
            <div>
              <label className="text-white text-sm mb-1 block">Starting Point</label>
              <DestinationSearch onSelect={setStartPoint} />
            </div>

            <div>
              <label className="text-white text-sm mb-1 block">Destination</label>
              <DestinationSearch onSelect={setDestination} />
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="relative">
              <label className={LABEL_STYLE}>Start Date</label>
              <Calendar className="absolute left-4 top-4 text-cyan-300" />
              <input type="date" name="startDate" onChange={handleChange} className={`${INPUT_STYLE} pl-12`} />
            </div>

            <div className="relative">
              <label className={LABEL_STYLE}>End Date</label>
              <Calendar className="absolute left-4 top-4 text-cyan-300" />
              <input type="date" name="endDate" onChange={handleChange} className={`${INPUT_STYLE} pl-12`} />
            </div>
          </div>

          {/* Travelers */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            <div className="relative">
              <label className={LABEL_STYLE}>Adults</label>
              <Users className="absolute left-4 top-4 text-cyan-300" />
              <input type="number" name="adults" placeholder="1" onChange={handleChange} className={`${INPUT_STYLE} pl-12`} />
            </div>

            <div className="relative">
              <label className={LABEL_STYLE}>Children</label>
              <Users className="absolute left-4 top-4 text-cyan-300" />
              <input type="number" name="children" placeholder="0" onChange={handleChange} className={`${INPUT_STYLE} pl-12`} />
            </div>

            <div className="relative col-span-2">
              <label className={LABEL_STYLE}>Baggage</label>
              <Briefcase className="absolute left-4 top-4 text-cyan-300" />
              <select name="baggage" onChange={handleChange} className={`${INPUT_STYLE} pl-12 appearance-none`}>
                <option value="">Select baggage</option>
                <option value="Economy">Economy</option>
                <option value="Premium">Premium</option>
                <option value="Luxury">Luxury</option>
              </select>
            </div>
          </div>

          {/* Stay Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            <div className="relative">
              <label className={LABEL_STYLE}>Hotel Type</label>
              <Hotel className="absolute left-4 top-4 text-cyan-300" />
              <select name="hotelType" onChange={handleChange} className={`${INPUT_STYLE} pl-12`}>
                <option value="">Select hotel type</option>
                <option value="Standard">Standard</option>
                <option value="Boutique">Boutique</option>
                <option value="Luxury">Luxury</option>
              </select>
            </div>

            <div className="relative">
              <label className={LABEL_STYLE}>Accommodation Type</label>
              <Bed className="absolute left-4 top-4 text-cyan-300" />
              <select name="accommodationType" onChange={handleChange} className={`${INPUT_STYLE} pl-12`}>
                <option value="">Select accommodation</option>
                <option value="Mid">Mid-Range</option>
                <option value="Villa">Luxury Villa</option>
                <option value="Estate">Private Estate</option>
              </select>
            </div>
          </div>

          {/* Interests */}
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-cyan-300 mb-4 flex items-center">
              <Heart className="mr-2" /> Interests
            </h2>

            <div className="flex flex-wrap gap-3">
              {interestTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleInterestToggle(tag)}
                  className={`px-4 py-2 rounded-full text-sm transition ${
                    formData.interests.includes(tag)
                      ? `bg-gradient-to-r ${PRIMARY} text-white shadow-lg`
                      : "bg-white/10 text-gray-300 hover:bg-white/20"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Additional Notes */}
          <div className="mt-10 relative">
            <label className={LABEL_STYLE}>Additional Notes</label>
            <MessageSquare className="absolute left-4 top-4 text-cyan-300" />
            <textarea
              name="additionalNotes"
              onChange={handleChange}
              className={`${INPUT_STYLE} pl-12 h-28`}
              placeholder="VIP requests, special arrangements..."
            />
          </div>

          {/* Submit */}
          <div className="text-center mt-12">
            <button
              className={`px-12 py-4 text-xl font-bold rounded-full bg-gradient-to-r ${PRIMARY} shadow-teal-100/30 shadow-xl hover:scale-[1.03] transition`}
            >
              Confirm Luxury Trip
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
