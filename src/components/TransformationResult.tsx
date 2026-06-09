import { CheckCircle2, Navigation, Wrench } from "lucide-react";
import { Navigate } from "react-router-dom";
import type { TransformedJob } from "../types";

export default function TransformationResult({
  transformedJob,
}: {
  transformedJob: TransformedJob | null;
}) {
  if (!transformedJob) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <h2 className="text-sm font-semibold text-slate-500 tracking-wider uppercase mb-2">
          New Job Transformation
        </h2>
        <h1 className="text-4xl font-bold text-slate-900 mb-6 border-b border-slate-100 pb-6">
          {transformedJob.newJobTitle || "AI Development Engineer"}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-50 p-6 rounded-lg border border-slate-100">
            <h3 className="flex items-center text-lg font-semibold text-slate-800 mb-4">
              <Navigation className="mr-2 h-5 w-5 text-blue-500" />
              Recommended Training
            </h3>
            <p className="text-slate-600 mb-1">
              <span className="font-medium text-slate-900">Institute:</span>{" "}
              {transformedJob.recommendedTrainingInstitute || "Institute of Technology"}
            </p>
            <p className="text-slate-600 mb-4">
              <span className="font-medium text-slate-900">Course:</span>{" "}
              {transformedJob.course || "Generative AI Engineering Professional Certificate"}
            </p>
            <a 
              href={`https://www.google.com/search?q=${encodeURIComponent(transformedJob.course + " " + transformedJob.recommendedTrainingInstitute + " Professional Training College University")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-500 bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-md transition-colors"
            >
              <Navigation className="mr-2 h-4 w-4" />
              Find Training Institutions
            </a>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Skills Gained */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
          <h3 className="flex items-center text-xl font-bold text-slate-900 mb-6">
            <CheckCircle2 className="mr-3 h-6 w-6 text-green-500" />
            Skills Gained
          </h3>
          <ul className="space-y-4">
            {transformedJob.skillsGained?.map((skill, index) => (
              <li key={index} className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Category: {skill.category}
                </span>
                <span className="text-slate-800 font-medium">{skill.skill}</span>
              </li>
            ))}
            {!transformedJob.skillsGained?.length && (
              <li className="text-slate-500 italic">No specific skills listed.</li>
            )}
          </ul>
        </div>

        {/* Tools Learned */}
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
          <h3 className="flex items-center text-xl font-bold text-slate-900 mb-6">
            <Wrench className="mr-3 h-6 w-6 text-blue-500" />
            Tools Learned
          </h3>
          <ul className="space-y-4">
            {transformedJob.toolsLearned?.map((tool, index) => (
              <li key={index} className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Category: {tool.category}
                </span>
                <span className="text-slate-800 font-medium">{tool.tool}</span>
              </li>
            ))}
            {!transformedJob.toolsLearned?.length && (
              <li className="text-slate-500 italic">No specific tools listed.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}
