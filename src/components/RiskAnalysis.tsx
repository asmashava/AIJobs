import { Link, Navigate } from "react-router-dom";
import type { RiskProfile } from "../types";

export default function RiskAnalysis({
  riskProfile,
}: {
  riskProfile: RiskProfile | null;
}) {
  if (!riskProfile) {
    return <Navigate to="/" replace />;
  }

  // Determine color based on risk %
  const getRiskColor = (percent: number) => {
    if (percent > 60) return "text-red-600";
    if (percent > 30) return "text-amber-500";
    return "text-green-600";
  };

  return (
    <div className="max-w-2xl mx-auto mt-10">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 text-center animate-in fade-in slide-in-from-bottom-4">
        <h2 className="text-sm font-semibold text-slate-500 tracking-wider uppercase mb-8">
          Analysis Complete
        </h2>

        <div className="mb-10 space-y-4">
          <h3 className="text-2xl font-semibold text-slate-800">
            Risk of Job Being Replaced by AI Automation
          </h3>
          <div className={`text-7xl font-bold ${getRiskColor(riskProfile.riskPercentage)}`}>
            {riskProfile.riskPercentage}%
          </div>
          <div className="mt-4 text-xl text-slate-600">
            Timeline: <span className="font-semibold text-slate-800">{riskProfile.timeline}</span>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-8 mt-8">
          <h4 className="text-lg font-medium text-slate-800 mb-4">
            Take Control of Your Career
          </h4>
          <p className="text-slate-600 mb-8 max-w-md mx-auto">
            Get a personalized AI transformation path. Discover your new AI-aligned role, recommended training, and the skills you need to stay relevant.
          </p>

          <Link
            to="/pay"
            className="inline-flex items-center justify-center py-3 px-8 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-colors"
          >
            Unlock Transformation Path
          </Link>
          <p className="mt-4 text-sm text-slate-500">
            Premium Service. Secure checkout.
          </p>
        </div>
      </div>
    </div>
  );
}
