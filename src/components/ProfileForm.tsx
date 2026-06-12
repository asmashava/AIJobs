import type React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { jobCategories } from "../data";
import { jobMappings } from "../jobMappingData";
import type { JobProfile, RiskProfile } from "../types";
import { Loader2, Sparkles, Wand2 } from "lucide-react";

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
  const [aiSuggestionsEnabled, setAiSuggestionsEnabled] = useState(true);
  const [focusedField, setFocusedField] = useState<string | null>(null);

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

  const [customJobTitle, setCustomJobTitle] = useState("");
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

  const getAiSuggestion = (fieldName: string) => {
    let mapping = jobMappings.find((m) => m.originalTitle === formData.jobTitle || m.category === formData.jobTitle);
    if (!mapping && jobMappings.length > 0) {
      mapping = jobMappings[0]; // fallback
    }

    const suggestions: Record<string, string> = {
      jobTitle: "e.g. Data Scientist, Operations Manager, Product Manager",
      competency1: mapping ? `e.g. ${mapping.technical}` : "e.g. Analyzed datasets to extract actionable insights",
      competency2: mapping ? `e.g. ${mapping.strategic}` : "e.g. Cross-functional Leadership & Agile Delivery",
      competency3: mapping ? `e.g. ${mapping.operational}` : "e.g. Process Automation & Optimization",
      workExperience1: mapping ? `e.g. Senior ${mapping.originalTitle}` : "e.g. Senior Operations Analyst",
      workExperience2: mapping ? `e.g. ${mapping.originalTitle} Manager` : "e.g. Product Marketing Manager",
      workExperience3: mapping ? `e.g. Junior ${mapping.originalTitle}` : "e.g. Customer Success Intern",
      professionalDiploma: mapping ? `e.g. ${mapping.course}` : "e.g. Full-Stack Web Development Bootcamp",
      degree: "e.g. B.S. Computer Science",
      masters: "e.g. Master of Business Administration (MBA)",
      certification1: mapping ? `e.g. ${mapping.institute} Certification` : "e.g. AWS Certified Solutions Architect",
      certification2: "e.g. Certified Scrum Master (CSM)",
      certification3: "e.g. Project Management Professional (PMP)",
    };
    return suggestions[fieldName] || null;
  };

  const renderAiTooltip = (fieldName: string) => {
    if (!aiSuggestionsEnabled || focusedField !== fieldName) return null;
    const suggestion = getAiSuggestion(fieldName);
    if (!suggestion) return null;
    return (
      <div className="absolute z-10 bottom-full mb-2 left-0 bg-indigo-600 text-white text-xs px-3 py-1.5 rounded shadow-lg animate-in fade-in zoom-in-95 duration-200 border border-indigo-500 whitespace-nowrap flex items-center">
        <Sparkles className="w-3 h-3 mr-1.5 text-yellow-300" />
        <span className="font-medium mr-1 text-indigo-200">AI Suggests:</span> {suggestion}
        <div className="absolute -bottom-1 left-4 w-2 h-2 bg-indigo-600 rotate-45 border-b border-r border-indigo-500"></div>
      </div>
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const finalFormData = { ...formData, jobTitle: formData.jobTitle === "Other" ? customJobTitle : formData.jobTitle };
      const response = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalFormData),
      });

      await new Promise(resolve => setTimeout(resolve, 4000));

      if (!response.ok) {
        throw new Error("Failed to fetch risk profile");
      }

      const data = await response.json();
      setProfile(finalFormData);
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
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div className="text-left">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">Current Job Profile</h1>
          <p className="text-lg text-slate-600">Enter your professional details for advanced AI obsolescence analysis.</p>
        </div>
        <div className="flex items-center bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100 shadow-sm shrink-0">
          <Wand2 className="w-4 h-4 text-indigo-600 mr-2" />
          <span className="text-sm font-medium text-slate-700 mr-3">AI Suggestions</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input 
              type="checkbox" 
              checked={aiSuggestionsEnabled} 
              onChange={() => setAiSuggestionsEnabled(!aiSuggestionsEnabled)} 
              className="sr-only peer" 
            />
            <div className="w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
          </label>
        </div>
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
              <div className="relative w-full">
                <select
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleChange}
                  className="block w-full rounded-none border-slate-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 text-sm p-2 border bg-white cursor-pointer transition-colors"
                  required
                >
                <option value="" disabled>Select your role...</option>
                {[...jobCategories].sort((a, b) => a.title.localeCompare(b.title)).map((job) => (
                  <option key={job.id} value={job.title}>
                    {job.title}
                  </option>
                ))}
                <option value="Other">Other (Specify)</option>
                </select>
                {formData.jobTitle === "Other" && (
                  <input
                    type="text"
                    value={customJobTitle}
                    onChange={(e) => setCustomJobTitle(e.target.value)}
                    className="mt-3 block w-full rounded-none border-slate-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 text-sm p-2 border transition-colors"
                    placeholder="Type your profession here..."
                    required
                  />
                )}
              </div>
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
            <div className="space-y-4">
              {[1, 2, 3].map((num) => (
                <div key={num} className="grid grid-cols-1 gap-1 items-center relative">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Competency {num}
                  </label>
                  <div className="relative w-full">
                    {renderAiTooltip(`competency${num}`)}
                    <input
                      type="text"
                      name={`competency${num}`}
                      value={(formData as any)[`competency${num}`]}
                      onChange={handleChange}
                      onFocus={() => setFocusedField(`competency${num}`)}
                      onBlur={() => setFocusedField(null)}
                      className="block w-full rounded-none border-slate-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 text-sm p-2 border transition-colors relative z-0"
                      placeholder={num === 1 ? "e.g. Data Analysis" : num === 2 ? "e.g. Project Management" : "e.g. Public Speaking"}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm">3</span>
              Work Experience
            </h2>
            <div className="space-y-4">
              {[1, 2, 3].map((num) => (
                <div key={num} className="grid grid-cols-1 gap-1 items-center relative">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Past Role {num}
                  </label>
                  <div className="relative w-full">
                    {renderAiTooltip(`workExperience${num}`)}
                    <input
                      type="text"
                      name={`workExperience${num}`}
                      value={(formData as any)[`workExperience${num}`]}
                      onChange={handleChange}
                      onFocus={() => setFocusedField(`workExperience${num}`)}
                      onBlur={() => setFocusedField(null)}
                      className="block w-full rounded-none border-slate-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 text-sm p-2 border transition-colors relative z-0"
                      placeholder={num === 1 ? "e.g. Junior Analyst" : num === 2 ? "e.g. Coordinator" : "e.g. Intern"}
                    />
                  </div>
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
          
          <div className="grid grid-cols-1 gap-x-8 gap-y-5">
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
              <div className="relative w-full">
                {renderAiTooltip("professionalDiploma")}
                <input
                  type="text"
                  name="professionalDiploma"
                  value={formData.professionalDiploma}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("professionalDiploma")}
                  onBlur={() => setFocusedField(null)}
                  className="block w-full rounded-none border-slate-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 text-sm p-2 border transition-colors relative z-0"
                  placeholder="e.g. Coding Bootcamp"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_3fr] gap-4 items-center">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                Bachelor's Degree
              </label>
              <div className="relative w-full">
                {renderAiTooltip("degree")}
                <input
                  type="text"
                  name="degree"
                  value={formData.degree}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("degree")}
                  onBlur={() => setFocusedField(null)}
                  className="block w-full rounded-none border-slate-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 text-sm p-2 border transition-colors relative z-0"
                  placeholder="e.g. BS Computer Science"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_3fr] gap-4 items-center">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                Master's Degree
              </label>
              <div className="relative w-full">
                {renderAiTooltip("masters")}
                <input
                  type="text"
                  name="masters"
                  value={formData.masters}
                  onChange={handleChange}
                  onFocus={() => setFocusedField("masters")}
                  onBlur={() => setFocusedField(null)}
                  className="block w-full rounded-none border-slate-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 text-sm p-2 border transition-colors relative z-0"
                  placeholder="e.g. MBA"
                />
              </div>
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
            
            <div className="col-span-1 pt-6 border-t border-slate-200 mt-2 space-y-4">
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider pb-2">
                Other Licenses / Certifications
              </label>
              <div className="space-y-4">
                {[1, 2, 3].map((num) => (
                  <div key={`cert${num}`} className="grid grid-cols-1 sm:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_3fr] gap-4 items-center">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Certification {num}
                    </label>
                    <div className="relative w-full">
                      {renderAiTooltip(`certification${num}`)}
                      <input
                        type="text"
                        name={`certification${num}`}
                        value={(formData as any)[`certification${num}`]}
                        onChange={handleChange}
                        onFocus={() => setFocusedField(`certification${num}`)}
                        onBlur={() => setFocusedField(null)}
                        className="block w-full rounded-none border-slate-300 shadow-sm focus:border-yellow-400 focus:ring-yellow-400 text-sm p-2 border transition-colors relative z-0"
                        placeholder={`e.g. Professional License Name`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 w-full max-w-sm mx-auto">
          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center py-5 px-6 rounded-full shadow-xl text-lg font-bold text-white bg-red-600 hover:bg-red-700 border-2 border-yellow-400 active:scale-95 transition-all disabled:opacity-50 hover:shadow-red-500/20"
          >
            {loading ? "Analyzing Profile..." : "Generate Risk Profile (Free)"}
          </button>
          <p className="text-center text-sm text-slate-500 mt-4 leading-relaxed">
            By submitting, you agree to the AI analysis of your career profile. Results are completely free.
          </p>
        </div>
      </form>
    </div>
  );
}
