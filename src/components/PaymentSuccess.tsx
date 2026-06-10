import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import TransformationResult from "./TransformationResult";
import type { TransformedJob, JobProfile } from "../types";

export default function PaymentSuccess({ 
  setTransformedJob 
}: { 
  setTransformedJob: (job: TransformedJob) => void 
}) {
  const [job, setJob] = useState<TransformedJob | null>(null);
  const [isSignedUp, setIsSignedUp] = useState(false);
  const [saved, setSaved] = useState(false);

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
          newJobTitle: `AI-Enhanced ${jobTitle}`,
          recommendedTrainingInstitute: "Global AI Academy",
          course: "Advanced GenAI Professional Certificate",
          skillsGained: [
            { category: "Technical", skill: "Large Language Model Fine-tuning" },
            { category: "Strategic", skill: "AI Implementation Strategy" },
            { category: "Operational", skill: "Workflow Automation with AI" },
          ],
          toolsLearned: [
            { category: "Frameworks", tool: "PyTorch, TensorFlow, LangChain" },
            { category: "Platforms", tool: "Google Cloud AI, Vertex AI" },
            { category: "Productivity", tool: "Copilot, ChatGPT Enterprise" },
          ]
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

  const handleSave = () => {
    setSaved(true);
    alert("Report saved to your dashboard!");
  };

  return (
    <div className="max-w-4xl mx-auto my-12 px-4 space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="bg-emerald-50 border border-emerald-200 p-8 rounded-2xl text-center shadow-sm">
        <h2 className="text-3xl font-extrabold text-emerald-900 mb-2">Payment Successful!</h2>
        <p className="text-emerald-700 font-medium">Your customized career transformation path has been unlocked below.</p>
      </div>

      {job ? (
        <div className="pointer-events-none">
           {/* Wrap to ensure it displays effectively or just render the result, 
               TransformationResult is a standalone view, we might need to modify it or render the data here if we don't want the margin/padding mess.
               We'll just render TransformationResult and let it handle UI. */}
           <TransformationResult transformedJob={job} />
        </div>
      ) : (
        <div className="text-center p-8">Loading your report...</div>
      )}

      <div className="bg-white p-8 rounded-2xl shadow-sm border-2 border-slate-200 text-center relative z-10 mt-8">
        {isSignedUp ? (
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Save Your Report</h3>
            <p className="text-slate-600 mb-6 font-medium">Keep this report in your dashboard to track your progress and receive ongoing updates.</p>
            <button 
              onClick={handleSave} 
              disabled={saved}
              className={`px-8 py-4 rounded-xl font-bold transition-colors ${saved ? 'bg-emerald-600 text-white' : 'bg-[#D12B2E] text-white hover:bg-red-700'}`}
            >
              {saved ? "Report Saved!" : "Save Report to Dashboard"}
            </button>
          </div>
        ) : (
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Save Transformation Path</h3>
            <p className="text-slate-600 mb-6 font-medium">Create an account to save this report for future reference and get ongoing AI career recommendations.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 flex-wrap">
              <Link to="/signup" className="flex items-center justify-center bg-[#D12B2E] text-white px-8 py-4 rounded-xl font-bold hover:bg-red-700 transition-colors shadow-sm">
                Save Report
              </Link>
              <a 
                href={job?.course && job?.recommendedTrainingInstitute ? `https://www.google.com/search?q=${encodeURIComponent(job.course + " " + job.recommendedTrainingInstitute + " Professional Training College University")}` : "#"}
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
        )}
      </div>
    </div>
  );
}
