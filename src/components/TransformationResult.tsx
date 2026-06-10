import { Briefcase, GraduationCap, Cpu, Code, Target, Award, Globe, Zap } from "lucide-react";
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
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4">
      {/* Resume Container */}
      <div id="resume-container" className="bg-white p-10 rounded-2xl shadow-lg border border-slate-200">
        
        {/* Header */}
        <div className="border-b-4 border-slate-900 pb-6 mb-8 mt-2">
          <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tight mb-3">
            {transformedJob.newJobTitle || "AI-Augmented Professional"}
          </h1>
          <p className="text-xl text-slate-600 font-medium italic">
            Future-Ready Hybrid Role · 2026-2027
          </p>
        </div>

        {/* Professional Synopsis */}
        <div className="mb-8">
          <h2 className="flex items-center text-xl font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
            <Target className="mr-2 h-5 w-5 text-emerald-600" />
            Professional Synopsis
          </h2>
          <p className="text-slate-700 leading-relaxed text-lg">
            {transformedJob.professionalSynopsis || "Future-ready professional with native fluency in generative AI workflows. Focus on driving transformation, not just local optimization."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Futuristic Skills Matrix */}
          <div>
            <h2 className="flex items-center text-xl font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
              <Cpu className="mr-2 h-5 w-5 text-indigo-600" />
              Futuristic Skills Matrix
            </h2>
            <div className="space-y-4">
              {transformedJob.futuristicSkillsMatrix?.map((matrix, idx) => (
                <div key={idx}>
                  <h3 className="font-semibold text-slate-800 flex items-center mb-1">
                    <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full mr-2"></span>
                    {matrix.category}
                  </h3>
                  <ul className="list-disc list-inside text-slate-600 text-sm ml-4">
                    {matrix.skills.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Technical & Adaptive Tools */}
          <div>
            <h2 className="flex items-center text-xl font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
              <Code className="mr-2 h-5 w-5 text-blue-600" />
              Technical & Adaptive Tools
            </h2>
            <div className="space-y-4 text-sm">
              {transformedJob.technicalTools?.map((toolGroup, idx) => (
                <div key={idx}>
                  <h3 className="font-semibold text-slate-800">{toolGroup.category}</h3>
                  <p className="text-slate-600">{toolGroup.tools}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Professional Experience */}
        <div className="mb-8">
          <h2 className="flex items-center text-xl font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
            <Briefcase className="mr-2 h-5 w-5 text-orange-600" />
            Professional Experience (AI-Augmented)
          </h2>
          <div className="space-y-6">
            {transformedJob.professionalExperience?.map((exp, idx) => (
              <div key={idx} className="relative pl-4 border-l-2 border-slate-200">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                  <h3 className="text-lg font-bold text-slate-900">{exp.title}</h3>
                  <span className="text-sm font-medium text-slate-500">{exp.duration}</span>
                </div>
                <h4 className="text-md font-semibold text-slate-700 mb-2">{exp.organization}</h4>
                <ul className="list-disc list-inside text-slate-600 space-y-1">
                  {exp.achievements.map((ach, i) => <li key={i}>{ach}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Certified AI-Ready Education */}
        <div className="mb-8">
          <h2 className="flex items-center text-xl font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
            <GraduationCap className="mr-2 h-5 w-5 text-purple-600" />
            Certified AI-Ready Education
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {transformedJob.certifiedEducation?.map((edu, idx) => (
              <div key={idx} className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <h3 className="font-bold text-slate-900 text-sm mb-1">{edu.credential}</h3>
                <p className="text-slate-700 text-xs font-semibold">{edu.institution} | {edu.year}</p>
                <p className="text-slate-500 text-xs mt-2 italic">Focus: {edu.focus}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Future-Ready Projects */}
          <div>
            <h2 className="flex items-center text-xl font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
              <Award className="mr-2 h-5 w-5 text-teal-600" />
              Future-Ready Projects
            </h2>
            <div className="space-y-4">
              {transformedJob.projects?.map((proj, idx) => (
                <div key={idx}>
                  <h3 className="font-semibold text-slate-800 mb-1">{proj.title}</h3>
                  <p className="text-slate-600 text-sm">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Adaptability & Languages */}
          <div className="space-y-8">
            <div>
              <h2 className="flex items-center text-xl font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
                <Zap className="mr-2 h-5 w-5 text-yellow-500" />
                Future Adaptability Metrics
              </h2>
              <ul className="list-disc list-inside text-slate-600 text-sm">
                {transformedJob.adaptabilityMetrics?.map((met, idx) => <li key={idx}>{met}</li>)}
              </ul>
            </div>

            <div>
              <h2 className="flex items-center text-xl font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
                <Globe className="mr-2 h-5 w-5 text-blue-400" />
                Languages & Neural Interfaces
              </h2>
              <ul className="list-disc list-inside text-slate-600 text-sm">
                {transformedJob.languagesAndInterfaces?.map((lang, idx) => <li key={idx}>{lang}</li>)}
              </ul>
            </div>
          </div>
        </div>

        {/* Philosophy */}
        <div className="bg-slate-900 text-slate-50 p-6 rounded-xl text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none"></div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-4">Future Statement of Philosophy</h2>
          <p className="text-xl font-serif italic text-slate-200 leading-relaxed px-4">
            "{transformedJob.philosophy || "I do not compete with AI. I compete with those who fear it."}"
          </p>
        </div>

      </div>
    </div>
  );
}
