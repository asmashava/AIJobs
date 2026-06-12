/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MemoryRouter as Router, Route, Routes } from "react-router-dom";
import { useState } from "react";
import Layout from "./components/Layout";
import ProfileForm from "./components/ProfileForm";
import RiskAnalysis from "./components/RiskAnalysis";
import PaymentGate from "./components/PaymentGate";
import PaymentSuccess from "./components/PaymentSuccess";
import PaymentCancel from "./components/PaymentCancel";
import TransformationResult from "./components/TransformationResult";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import WelcomePage from "./components/WelcomePage";
import Signup from "./components/Signup";
import Login from "./components/Login";
import { PrivacyPolicy } from "./components/PrivacyPolicy";
import { TermsOfService } from "./components/TermsOfService";
import { FutureWorkBlog } from "./components/FutureWorkBlog";
import { BlogDevOpsLLM } from "./components/BlogDevOpsLLM";
import { BlogGlobalITSummit } from "./components/BlogGlobalITSummit";
import { BlogPostgresTuning } from "./components/BlogPostgresTuning";
import { RiskMethodologies } from "./components/RiskMethodologies";
import { AboutAIJobs } from "./components/AboutAIJobs";
import { HelpCenter } from "./components/HelpCenter";
import { Partners } from "./components/Partners";
import UserDashboard from "./components/UserDashboard";
import { AIAssistantWidget } from "./components/AIAssistantWidget";
import { AIPopupTips } from "./components/AIPopupTips";
import { AIProvider } from "./context/AIContext";
import type { JobProfile, RiskProfile, TransformedJob } from "./types";

export default function App() {
  const [profile, setProfile] = useState<JobProfile | null>(null);
  const [riskProfile, setRiskProfile] = useState<RiskProfile | null>(null);
  const [transformedJob, setTransformedJob] = useState<TransformedJob | null>(null);

  return (
    <AIProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true } as any}>
        <AIAssistantWidget />
        <AIPopupTips />
        <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route element={<Layout />}>
          <Route 
            path="/signup" 
            element={<Signup />} 
          />
          <Route 
            path="/login" 
            element={<Login />} 
          />
          <Route 
            path="/privacy" 
            element={<PrivacyPolicy />} 
          />
          <Route 
            path="/terms" 
            element={<TermsOfService />} 
          />
          <Route 
            path="/methodologies" 
            element={<RiskMethodologies />} 
          />
          <Route 
            path="/blog" 
            element={<FutureWorkBlog />} 
          />
          <Route 
            path="/blog/llms-in-enterprise-devops" 
            element={<BlogDevOpsLLM />} 
          />
          <Route 
            path="/blog/kaziwai-global-it-summit-2026" 
            element={<BlogGlobalITSummit />} 
          />
          <Route 
            path="/blog/postgresql-tuning-ecommerce" 
            element={<BlogPostgresTuning />} 
          />
          <Route 
            path="/about" 
            element={<AboutAIJobs />} 
          />
          <Route 
            path="/help" 
            element={<HelpCenter />} 
          />
          <Route 
            path="/partners" 
            element={<Partners />} 
          />
          <Route 
            path="/dashboard" 
            element={<UserDashboard />} 
          />
          <Route 
            path="/profile" 
            element={<ProfileForm setProfile={setProfile} setRiskProfile={setRiskProfile} />} 
          />
          <Route 
            path="/risk" 
            element={<RiskAnalysis riskProfile={riskProfile} />} 
          />
          <Route 
            path="/pay" 
            element={<PaymentGate profile={profile} setTransformedJob={setTransformedJob} />} 
          />
          <Route 
            path="/payment/success" 
            element={<PaymentSuccess setTransformedJob={setTransformedJob} />} 
          />
          <Route 
            path="/payment/cancel" 
            element={<PaymentCancel />} 
          />
          <Route 
            path="/result" 
            element={<TransformationResult transformedJob={transformedJob} />} 
          />
          <Route 
            path="/admin/login" 
            element={<AdminLogin />} 
          />
          <Route 
            path="/admin/dashboard" 
            element={<AdminDashboard />} 
          />
        </Route>
      </Routes>
      </Router>
    </AIProvider>
  );
}
