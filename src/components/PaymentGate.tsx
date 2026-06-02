import { useState, useMemo } from "react";
import { Navigate } from "react-router-dom";
import type { JobProfile, TransformedJob } from "../types";

const SADC_COUNTRIES = [
  "Angola", 
  "Botswana", 
  "Comoros", 
  "Democratic Republic of the Congo (DRC)", 
  "Eswatini (formerly Swaziland)", 
  "Lesotho", 
  "Madagascar", 
  "Malawi", 
  "Mauritius", 
  "Mozambique", 
  "Namibia", 
  "Seychelles", 
  "South Africa", 
  "Tanzania", 
  "Zambia", 
  "Zimbabwe"
];

const ALL_COUNTRIES = [
  // A brief list of common countries plus SADC for the dropdown, 
  // actually let's just make a robust list or just SADC and 'Other/International' 
  // The user said "Country: {Country Selection Dropdown}", we should probably include a comprehensive list or at least SADC + some major ones.
  // We'll generate a decent list natively.
  "United States", "United Kingdom", "Canada", "Australia",
  ...SADC_COUNTRIES,
  "India", "Germany", "France", "Japan", "China", "Brazil", "Nigeria", "Kenya", "Other"
].sort();

export default function PaymentGate({
  profile,
  setTransformedJob,
}: {
  profile: JobProfile | null;
  setTransformedJob: (job: TransformedJob) => void;
}) {
  const [selectedCountry, setSelectedCountry] = useState<string>("");

  if (!profile) {
    return <Navigate to="/" replace />;
  }

  const handleSelectPayment = () => {
    if (!selectedCountry) {
      alert("Please select your country first.");
      return;
    }
    
    // Direct based on country
    if (SADC_COUNTRIES.includes(selectedCountry)) {
      window.location.href = "https://pay.ikhokha.com/kaziwai/productsandservices/kaziwai";
    } else {
      window.location.href = "https://www.paypal.com/ncp/payment/SVQY723YQ5JPS";
    }
  };

  return (
    <div className="max-w-xl mx-auto my-12 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl border-2 border-slate-200">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-[#D12B2E]">Unlock Transformation Path</h2>
          <p className="text-slate-600 mt-2 font-medium">
            Choose your payment method to receive your personalized AI career transition plan.
          </p>
        </div>

        <div className="space-y-8 mb-8">
          {/* Cart Item Info */}
          <div className="flex flex-col md:flex-row items-center gap-6 p-6 border-2 border-slate-100 rounded-xl bg-slate-50">
            <div className="w-32 h-32 shrink-0 bg-white rounded-lg shadow-sm overflow-hidden border border-slate-200 flex items-center justify-center">
              <img 
                src="/ai_engineer.png" 
                alt="Personal AI Transition Plan" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback if image doesn't load
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=300&auto=format&fit=crop";
                }}
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Personal AI Transition Plan</h3>
              <p className="text-slate-500 text-sm mb-2">Comprehensive AI career transition strategy, customized for your background.</p>
              <div className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded-full">One-time payment</div>
            </div>
          </div>

          <div className="space-y-4">
            <label htmlFor="country" className="block text-sm font-bold text-slate-700">
              Select Your Country
            </label>
            <select
              id="country"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="w-full p-4 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-[#D12B2E] focus:border-[#D12B2E] transition-colors appearance-none bg-white font-medium"
            >
              <option value="">-- Choose a country --</option>
              {ALL_COUNTRIES.map(country => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          onClick={handleSelectPayment}
          className="w-full py-4 px-4 rounded-xl shadow-md text-lg font-bold text-white bg-black hover:bg-[#D12B2E] focus:outline-none focus:ring-4 focus:ring-slate-300 transition-colors duration-300"
        >
          Select Payment
        </button>
      </div>
    </div>
  );
}
