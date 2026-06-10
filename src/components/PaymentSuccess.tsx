import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TransformationResult from "./TransformationResult";
import type { TransformedJob, JobProfile } from "../types";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";

export default function PaymentSuccess({ 
  setTransformedJob 
}: { 
  setTransformedJob: (job: TransformedJob) => void 
}) {
  const [job, setJob] = useState<TransformedJob | null>(null);
  const [isSignedUp, setIsSignedUp] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  useEffect(() => {
    const fetchTransformation = async () => {
      const storedProfile = localStorage.getItem('aijobs_pending_profile');
      let profileData: JobProfile | null = null;
      let jobTitle = "Professional";
      
      if (storedProfile) {
        try {
          profileData = JSON.parse(storedProfile);
          if (profileData!.jobTitle) {
            jobTitle = profileData!.jobTitle;
          }
        } catch (e) {}
      }

      try {
        const response = await fetch('/api/transform', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ profile: profileData || { jobTitle } })
        });
        
        if (response.ok) {
          const newJob = await response.json();
          setJob(newJob);
          setTransformedJob(newJob);
        } else {
          throw new Error('Failed to generate transformation');
        }
      } catch (err) {
        // Fallback
        const newJob: TransformedJob = {
          newJobTitle: `AI-Augmented ${jobTitle}`,
          professionalSynopsis: "Future-ready software professional specializing in generative AI workflows, synthetic data modeling, and LLM orchestration. Proven track record of transforming AI disruption into exponential productivity gains.",
          futuristicSkillsMatrix: [
            { category: "AI Collaboration", skills: ["LLM Prompt Engineering", "Autonomous Agent Orchestration"] },
            { category: "Predictive Analytics", skills: ["Causal AI", "Real-time Emotion Prediction"] }
          ],
          certifiedEducation: [
            { credential: "Post-Graduate Certificate in Prompt Architecture", institution: "Global AI Academy", focus: "Zero-shot reasoning", year: "2025" }
          ],
          professionalExperience: [
            { title: "AI Process Transformation Specialist", organization: "OmniVerse Tech", duration: "July 2024 - Present", achievements: ["Replaced obsolete manual workflows with LLM orchestration.", "Created internal AI Readiness Score."] }
          ],
          projects: [
            { title: "VeriPrompt Framework", description: "Authored a bias-testing framework for LLM-generated copy." }
          ],
          technicalTools: [
            { category: "Frameworks", tools: "LangChain, AutoGPT" },
            { category: "LLMs", tools: "ChatGPT, Claude, Gemini" }
          ],
          adaptabilityMetrics: [
            "AI Literacy Score: 98th percentile",
            "Learning Velocity: 4 new tools/month"
          ],
          languagesAndInterfaces: [
            "Human Languages: English",
            "Neural APIs: GPT-7 integration"
          ],
          philosophy: "I do not compete with AI. I compete with those who fear it."
        };
        setJob(newJob);
        setTransformedJob(newJob);
      }
    };

    fetchTransformation();

    // Check if user is signed in (mock check, e.g. token in localStorage)
    const token = localStorage.getItem('auth_token');
    if (token) {
      setIsSignedUp(true);
    }
  }, [setTransformedJob]);

  const handleSavePDF = async () => {
    if (isGeneratingPDF) return;
    setIsGeneratingPDF(true);
    
    try {
      const element = document.getElementById("resume-container");
      if (!element) throw new Error("Resume container not found");
      
      const canvas = await html2canvas(element, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("AI_Agnostic_Resume.pdf");
      setSaved(true);
    } catch (e) {
      console.error("Failed to generate PDF", e);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto my-12 px-4 space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-2xl text-center shadow-sm">
        <h2 className="text-3xl font-extrabold text-emerald-900 mb-2">Payment Successful!</h2>
        <p className="text-emerald-700 font-medium">Your customized career transformation path has been unlocked below.</p>
      </div>

      {job ? (
        <div className="pointer-events-none">
           <TransformationResult transformedJob={job} />
        </div>
      ) : (
        <div className="text-center p-8">Loading your report...</div>
      )}

      <div className="bg-white p-8 rounded-2xl shadow-sm border-2 border-slate-200 text-center relative z-10 mt-8">
        <h3 className="text-2xl font-bold text-slate-900 mb-4">Save Transformation Path</h3>
        <p className="text-slate-600 mb-6 font-medium">Save this generated AI-Agnostic Resume report as a PDF to your device.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 flex-wrap">
          <button 
            onClick={handleSavePDF}
            disabled={isGeneratingPDF}
            className="flex items-center justify-center bg-[#D12B2E] text-white px-8 py-4 rounded-xl font-bold hover:bg-red-700 transition-colors shadow-sm disabled:opacity-50"
          >
            {isGeneratingPDF ? "Generating PDF..." : (saved ? "Report Downloaded!" : "Save Report")}
          </button>
          
          <a 
            href={job?.certifiedEducation && job.certifiedEducation[0] ? `https://www.google.com/search?q=${encodeURIComponent(job.certifiedEducation[0].credential + " " + job.certifiedEducation[0].institution + " Professional Training College University")}` : "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center bg-blue-50 text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-100 transition-colors border border-blue-100"
          >
            Find Institutions
          </a>
          
          <Link to="/" state={{ skipSplash: true }} className="flex items-center justify-center bg-slate-100 text-slate-700 px-8 py-4 rounded-xl font-bold hover:bg-slate-200 transition-colors border border-slate-200">
            Don't Save, Exit
          </Link>
        </div>
      </div>
    </div>
  );
}
