import type React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jobCategories } from "../data";
import type { JobProfile, RiskProfile } from "../types";
import { Loader2 } from "lucide-react";

export default function ProfileForm({
  setProfile,
  setRiskProfile,
}: {
  setProfile: (profile: JobProfile) => void;
  setRiskProfile: (risk: RiskProfile) => void;
}) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [progressText, setProgressText] = useState("");

  const loadingTexts = [
    "Initializing AI analysis engine...",
    "Analyzing core competencies against market trends...",
    "Assessing AI automation vectors for your role...",
    "Evaluating specific industry transformation data...",
    "Calculating role obsolescence probability...",
    "Compiling resilience and upskilling strategies...",
    "Finalizing comprehensive risk profile..."
  ];

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    let textInterval: ReturnType<typeof setInterval>;
    
    if (loading) {
      setProgress(0);
      let p = 0;
      interval = setInterval(() => {
        p += Math.random() * 10;
        if (p > 95) p = 95;
        setProgress(p);
      }, 400);

      let tIndex = 0;
      setProgressText(loadingTexts[0]);
      textInterval = setInterval(() => {
        const randomIndex = Math.floor(Math.random() * loadingTexts.length);
        setProgressText(loadingTexts[randomIndex]);
      }, 1000);
    } else {
      setProgress(100);
    }
    
    return () => {
      clearInterval(interval);
      clearInterval(textInterval);
    };
  }, [loading]);

  const [formData, setFormData] = useState<JobProfile>({
    jobTitle: "Software Engineer",
    competency1: "",
    competency2: "",
    competency3: "",
    workExperience1: "",
    workExperience2: "",
    workExperience3: "",
    highSchoolGraduate: "Y",
    professionalDiploma: "",
    degree: "",
    masters: "",
    phd: "N",
    certification1: "",
    certification2: "",
    certification3: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      // Show animation for at least a few seconds to keep user engaged
      await new Promise(resolve => setTimeout(resolve, 4000));

      if (!response.ok) {
        throw new Error("Failed to fetch risk profile");
      }

      const data = await response.json();
      setProfile(formData);
      setRiskProfile(data);
      navigate("/risk");
    } catch (error) {
      console.error(error);
      alert("An error occurred during analysis.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-xl border-2 border-yellow-400 my-8 flex flex-col items-center justify-center min-h-[60vh] text-center animate-in fade-in duration-500">
        <Loader2 className="w-16 h-16 text-emerald-600 animate-spin mb-8" />
        <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-6 h-8">{progressText}</h2>
        <div className="w-full max-w-lg bg-slate-100 rounded-full h-4 mb-4 overflow-hidden border border-slate-200">
          <div 
            className="bg-emerald-500 h-4 rounded-full transition-all duration-300 ease-out relative overflow-hidden" 
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 bg-white/20 animate-[shimmer_1s_infinite_linear]" style={{ backgroundImage: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)' }}></div>
          </div>
        </div>
        <p className="text-slate-500 font-medium">{Math.round(progress)}% Complete</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-xl border-2 border-yellow-400 my-8">
      <div className="mb-10 text-center md:text-left">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Current Job Profile</h1>
        <p className="text-lg text-slate-600">Enter your professional details for advanced AI obsolescence analysis.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        
        {/* Job Details Bento */}
        <div className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200">
          <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm">1</span>
            Primary Role
          </h2>
          <div className="space-y-4 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] gap-4 items-center max-w-2xl">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                Job Title
              </label>
              <select
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                className="block w-full rounded-none border-slate-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 text-sm p-2 border bg-white cursor-pointer transition-colors"
                required
              >
              <option value="" disabled>Select your role...</option>
              {jobCategories.map((job) => (
                <option key={job.id} value={job.title}>
                  {job.title}
                </option>
              ))}
              </select>
            </div>
          </div>
        </div>

        {/* Competencies & Experience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm">2</span>
              Core Competencies
            </h2>
            <div className="space-y-3">
              {[1, 2, 3].map((num) => (
                <div key={num} className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] gap-4 items-center">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Competency {num}
                  </label>
                  <input
                    type="text"
                    name={`competency${num}`}
                    value={(formData as any)[`competency${num}`]}
                    onChange={handleChange}
                    className="block w-full rounded-none border-slate-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 text-sm p-2 border transition-colors"
                    placeholder={num === 1 ? "e.g. Data Analysis" : num === 2 ? "e.g. Project Management" : "e.g. Public Speaking"}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm">3</span>
              Work Experience
            </h2>
            <div className="space-y-3">
              {[1, 2, 3].map((num) => (
                <div key={num} className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] gap-4 items-center">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Past Role {num}
                  </label>
                  <input
                    type="text"
                    name={`workExperience${num}`}
                    value={(formData as any)[`workExperience${num}`]}
                    onChange={handleChange}
                    className="block w-full rounded-none border-slate-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 text-sm p-2 border transition-colors"
                    placeholder={num === 1 ? "e.g. Junior Analyst" : num === 2 ? "e.g. Coordinator" : "e.g. Intern"}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education & Certs Bento */}
        <div className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200">
          <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm">4</span>
            Education & Certifications
          </h2>
          
          <div className="grid grid-cols-1 gap-x-8 gap-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_3fr] gap-4 items-center">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                High School Graduate
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="highSchoolGraduate"
                    value="Y"
                    checked={formData.highSchoolGraduate === "Y"}
                    onChange={handleChange}
                    className="w-4 h-4 text-emerald-600 focus:ring-yellow-400 border-slate-300"
                  />
                  <span className="text-sm font-medium text-slate-700">Yes</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="highSchoolGraduate"
                    value="N"
                    checked={formData.highSchoolGraduate === "N"}
                    onChange={handleChange}
                    className="w-4 h-4 text-emerald-600 focus:ring-yellow-400 border-slate-300"
                  />
                  <span className="text-sm font-medium text-slate-700">No</span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_3fr] gap-4 items-center">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                Professional Diploma
              </label>
              <input
                type="text"
                name="professionalDiploma"
                value={formData.professionalDiploma}
                onChange={handleChange}
                className="block w-full rounded-none border-slate-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 text-sm p-2 border transition-colors"
                placeholder="e.g. Coding Bootcamp"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_3fr] gap-4 items-center">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                Bachelor's Degree
              </label>
              <input
                type="text"
                name="degree"
                value={formData.degree}
                onChange={handleChange}
                className="block w-full rounded-none border-slate-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 text-sm p-2 border transition-colors"
                placeholder="e.g. BS Computer Science"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_3fr] gap-4 items-center">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                Master's Degree
              </label>
              <input
                type="text"
                name="masters"
                value={formData.masters}
                onChange={handleChange}
                className="block w-full rounded-none border-slate-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 text-sm p-2 border transition-colors"
                placeholder="e.g. MBA"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_3fr] gap-4 items-center">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                PhD
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="phd"
                    value="Y"
                    checked={formData.phd === "Y"}
                    onChange={handleChange}
                    className="w-4 h-4 text-emerald-600 focus:ring-yellow-400 border-slate-300"
                  />
                  <span className="text-sm font-medium text-slate-700">Yes</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="phd"
                    value="N"
                    checked={formData.phd === "N"}
                    onChange={handleChange}
                    className="w-4 h-4 text-emerald-600 focus:ring-yellow-400 border-slate-300"
                  />
                  <span className="text-sm font-medium text-slate-700">No</span>
                </label>
              </div>
            </div>
            
            <div className="col-span-1 pt-6 border-t border-slate-200 mt-2 space-y-3">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider pb-2">
                Other Licenses / Certifications
              </label>
              <div className="space-y-3">
                {[1, 2, 3].map((num) => (
                  <div key={`cert${num}`} className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_3fr] gap-4 items-center">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Certification {num}
                    </label>
                    <input
                      type="text"
                      name={`certification${num}`}
                      value={(formData as any)[`certification${num}`]}
                      onChange={handleChange}
                      className="block w-full rounded-none border-slate-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 text-sm p-2 border transition-colors"
                      placeholder={`e.g. Professional License Name`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8">
          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-5 px-6 rounded-full shadow-lg text-lg font-bold text-white bg-red-600 hover:bg-red-700 border-2 border-yellow-400 active:scale-95 transition-all disabled:opacity-50"
          >
            {loading ? "Analyzing Profile..." : "Generate Risk Profile (Free)"}
          </button>
          <p className="text-center text-sm text-slate-500 mt-4">
            By submitting, you agree to the AI analysis of your career profile. Results are completely free.
          </p>
        </div>
      </form>
    </div>
  );
}
