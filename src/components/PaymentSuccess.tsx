import type React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TransformationResult from "./TransformationResult";
import type { TransformedJob, JobProfile } from "../types";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import { Mail, Download } from "lucide-react";

export default function PaymentSuccess({ 
  setTransformedJob 
}: { 
  setTransformedJob: (job: TransformedJob) => void 
}) {
  const [job, setJob] = useState<TransformedJob | null>(null);
  const [isSignedUp, setIsSignedUp] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailAddress, setEmailAddress] = useState("");
  const [emailStatus, setEmailStatus] = useState<"idle" | "sending" | "sent">("idle");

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

  const generatePDFBase64 = async (): Promise<string | null> => {
    try {
      const element = document.getElementById("resume-container");
      if (!element) throw new Error("Resume container not found");
      
      // Give the dom a bit of time
      await new Promise(r => setTimeout(r, 100));

      const canvas = await html2canvas(element, { scale: 2, useCORS: true, logging: false });
      const imgData = canvas.toDataURL("image/png");
      
      // Calculate height to match aspect ratio
      const pdfWidth = 210; // A4 width in mm
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      // Create a custom size PDF to avoid cutting off
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [pdfWidth, Math.max(pdfHeight, 297)]
      });
      
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      return pdf.output('datauristring');
    } catch (e) {
      console.error("PDF Generation error", e);
      return null;
    }
  };

  const handleSavePDF = async () => {
    if (isGeneratingPDF) return;
    setIsGeneratingPDF(true);
    
    try {
      const element = document.getElementById("resume-container");
      if (!element) throw new Error("Resume container not found");
      
      const canvas = await html2canvas(element, { scale: 2, useCORS: true, logging: false });
      const imgData = canvas.toDataURL("image/png");
      const pdfWidth = 210;
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [pdfWidth, Math.max(pdfHeight, 297)]
      });
      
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

  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailAddress) return;
    setEmailStatus("sending");
    try {
      const pdfBase64 = await generatePDFBase64();
      if (!pdfBase64) throw new Error("Failed to generate PDF");

      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ emailAddress, pdfBase64 })
      });

      if (!res.ok) throw new Error("Failed to send email");

      setEmailStatus("sent");
      setTimeout(() => {
        setShowEmailModal(false);
        setEmailStatus("idle");
        setEmailAddress("");
      }, 3000);
    } catch (error) {
      console.error("Failed to send email", error);
      alert("Failed to send the email report. Please try again.");
      setEmailStatus("idle");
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
        <p className="text-slate-600 mb-6 font-medium">Download this generated AI-Agnostic Resume report as a PDF to your device or receive it via email.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 flex-wrap">
          <button 
            onClick={handleSavePDF}
            disabled={isGeneratingPDF}
            className="flex items-center justify-center bg-[#D12B2E] text-white px-8 py-4 rounded-xl font-bold hover:bg-red-700 transition-colors shadow-sm disabled:opacity-50"
          >
            <Download className="w-5 h-5 mr-2" />
            {isGeneratingPDF ? "Generating PDF..." : (saved ? "Report Downloaded!" : "Download PDF")}
          </button>
          
          <button 
            onClick={() => setShowEmailModal(true)}
            className="flex items-center justify-center bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-colors shadow-sm"
          >
            <Mail className="w-5 h-5 mr-2" />
            Email Report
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

      {showEmailModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setShowEmailModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              ✕
            </button>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Email Your Report</h3>
            <p className="text-slate-600 mb-6 text-sm">We'll send a high-quality PDF version of your AI-Agnostic Resume directly to your inbox.</p>
            
            {emailStatus === "sent" ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-slate-900 text-lg">Email Sent!</h4>
                <p className="text-slate-600">Please check your inbox.</p>
              </div>
            ) : (
              <form onSubmit={handleSendEmail} className="space-y-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    id="email"
                    required
                    value={emailAddress}
                    onChange={(e) => setEmailAddress(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="you@example.com"
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={emailStatus === "sending"}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-xl transition-colors disabled:opacity-70 flex justify-center items-center"
                >
                  {emailStatus === "sending" ? "Sending..." : "Send Report"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
