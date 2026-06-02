import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, Phone, ShieldCheck, CheckCircle2 } from "lucide-react";

const InputField = ({ label, name, value, onChange, placeholder, required = false, type = 'text', icon: Icon, className = '' }: any) => (
  <div className={`space-y-1.5 ${className}`}>
    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider">{label} {required && <span className="text-[#D12B2E]">*</span>}</label>
    <div className="relative">
      {Icon && <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className={`w-full ${Icon ? 'pl-9' : 'pl-3'} pr-4 py-2 bg-slate-50 border-2 border-slate-200 rounded-lg text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D12B2E]/20 focus:border-[#D12B2E] transition-all`}
      />
    </div>
  </div>
);

export default function Signup() {
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 1.5 | 2>(1);
  const [accountMode, setAccountMode] = useState<'register' | 'login'>('register');
  const [authMethod, setAuthMethod] = useState<'password' | 'social' | 'passkey'>('password');
  
  const [accountData, setAccountData] = useState({
    firstName: '',
    lastName: '',
    mobileNumber: '',
    email: '',
    password: ''
  });
  const [verificationCode, setVerificationCode] = useState('');
  
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAccountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAccountData({ ...accountData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      // Simulate login
      await new Promise(resolve => setTimeout(resolve, 800));
      localStorage.setItem("userToken", "mock-user-token");
      localStorage.setItem("userName", accountData.email);
      navigate("/profile");
    } catch {
      setError('Login failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCreateAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (authMethod === 'password' && accountData.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    setIsSubmitting(true);
    setError('');
    // Simulate sending passcode
    setTimeout(() => {
      setStep(1.5);
      setIsSubmitting(false);
    }, 1000);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      // Simulate verification
      await new Promise(resolve => setTimeout(resolve, 800));
      localStorage.setItem("userToken", "mock-user-token");
      localStorage.setItem("userName", `${accountData.firstName} ${accountData.lastName}`);
      setStep(2);
      
      // Auto redirect to Dashboard
      setTimeout(() => navigate("/dashboard"), 1500);
    } catch {
      setError('Verification failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-lg mx-auto my-12 px-4">
      <div className="bg-white rounded-3xl shadow-xl border-2 border-yellow-400 overflow-hidden">
        
        <div className="text-center space-y-4 pt-10 pb-6 border-b border-slate-100 bg-slate-50/50">
          <div className="w-16 h-16 mx-auto bg-black rounded-2xl flex items-center justify-center rotate-3 shadow-md text-white border-2 border-yellow-400">
            <User className="w-8 h-8 -rotate-3 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-black text-slate-800">Your AI Career Path</h2>
            <p className="text-sm font-medium text-slate-500 mt-2">
              {step === 1 ? "Step 1: Create an account or sign in" : step === 1.5 ? "Step 1.5: Verify your account" : "Registration Complete!"}
            </p>
          </div>
        </div>
        
        <div className="p-8">
          {error && (
            <div className="text-white text-sm font-bold text-center bg-[#D12B2E] py-3 rounded-xl mb-6 shadow-sm">
              {error}
            </div>
          )}

          {step === 1 && (
            <div className="max-w-md mx-auto">
              <div className="flex bg-slate-100 p-1 rounded-xl mb-8 border border-slate-200 shadow-inner">
                <button 
                  onClick={() => setAccountMode('register')}
                  className={`flex-1 py-3 border-2 text-sm font-bold rounded-lg transition-all ${accountMode === 'register' ? 'bg-white border-yellow-400 shadow-sm text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                  Create Account
                </button>
                <button 
                  onClick={() => setAccountMode('login')}
                  className={`flex-1 py-3 border-2 text-sm font-bold rounded-lg transition-all ${accountMode === 'login' ? 'bg-white border-yellow-400 shadow-sm text-slate-900' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                  Sign In
                </button>
              </div>

              {accountMode === 'register' ? (
                <form onSubmit={handleCreateAccount} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <InputField label="First Name" name="firstName" value={accountData.firstName} onChange={handleAccountChange} required />
                    <InputField label="Last Name" name="lastName" value={accountData.lastName} onChange={handleAccountChange} required />
                  </div>
                  <InputField label="Mobile Number (Optional)" name="mobileNumber" value={accountData.mobileNumber} onChange={handleAccountChange} icon={Phone} placeholder="+1 234 567 8900" />
                  
                  <div className="pt-6 border-t border-slate-100">
                    <label className="text-xs font-semibold text-slate-600 uppercase tracking-wider mb-3 block">Authentication Method</label>
                    <div className="flex gap-2 mb-6">
                      <button type="button" onClick={() => setAuthMethod('password')} className={`px-4 py-2 text-xs font-bold rounded-lg border-2 transition-colors ${authMethod === 'password' ? 'bg-black text-white border-black' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}>Email & Pass</button>
                      <button type="button" onClick={() => setAuthMethod('social')} className={`px-4 py-2 text-xs font-bold rounded-lg border-2 transition-colors ${authMethod === 'social' ? 'bg-[#D12B2E] text-white border-[#D12B2E]' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}>Social Media</button>
                      <button type="button" onClick={() => setAuthMethod('passkey')} className={`px-4 py-2 text-xs font-bold rounded-lg border-2 transition-colors ${authMethod === 'passkey' ? 'bg-black text-white border-black' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'}`}>Passkey</button>
                    </div>
                    
                    {authMethod === 'password' && (
                      <div className="space-y-4 animate-fade-in">
                        <InputField label="Email" name="email" type="email" value={accountData.email} onChange={handleAccountChange} required icon={Mail} />
                        <InputField label="Password" name="password" type="password" value={accountData.password} onChange={handleAccountChange} required icon={Lock} placeholder="Min 8 characters" />
                      </div>
                    )}

                    {authMethod === 'social' && (
                       <div className="p-6 border-2 border-slate-200 bg-slate-50 rounded-xl text-center text-sm font-bold text-slate-600 animate-fade-in">
                          Mock Social Connection
                          <div className="flex justify-center gap-4 mt-4">
                            <button type="button" className="px-4 py-2 bg-white border-2 border-slate-200 rounded-lg hover:border-blue-500 hover:text-blue-500 transition-colors">Google</button>
                            <button type="button" className="px-4 py-2 bg-white border-2 border-slate-200 rounded-lg hover:border-blue-800 hover:text-blue-800 transition-colors">LinkedIn</button>
                          </div>
                          <p className="text-xs text-slate-400 mt-4 font-normal">Clicking above will authenticate via secure OAuth</p>
                       </div>
                    )}

                    {authMethod === 'passkey' && (
                       <div className="space-y-4 animate-fade-in">
                          <InputField label="Email" name="email" type="email" value={accountData.email} onChange={handleAccountChange} required icon={Mail} />
                          <div className="p-6 border-2 border-slate-200 bg-slate-50 rounded-xl text-center text-sm font-bold text-slate-600">
                             Use TouchID / FaceID to securely login.
                             <div className="mt-4 text-[40px] opacity-30 flex justify-center">🔐</div>
                          </div>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 text-center py-4 font-medium">
                    By continuing, you agree to our <Link to="/terms" className="text-[#D12B2E] hover:underline font-bold">Terms</Link> and <Link to="/privacy" className="text-[#D12B2E] hover:underline font-bold">Privacy Policy</Link>.
                  </p>

                  <button type="submit" disabled={isSubmitting} className="w-full h-14 rounded-xl text-sm font-black tracking-widest uppercase bg-black hover:bg-[#D12B2E] text-white transition-colors border-2 border-yellow-400 shadow-md">
                    {isSubmitting ? 'Processing...' : 'Create Account'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleLogin} className="space-y-6">
                  <InputField label="Email" name="email" type="email" value={accountData.email} onChange={handleAccountChange} required icon={Mail} />
                  <InputField label="Password" name="password" type="password" value={accountData.password} onChange={handleAccountChange} required icon={Lock} />
                  <button type="submit" disabled={isSubmitting} className="w-full h-14 rounded-xl text-sm font-black tracking-widest uppercase bg-black hover:bg-[#D12B2E] text-white transition-colors border-2 border-yellow-400 shadow-md mt-6">
                    {isSubmitting ? 'Signing in...' : 'Sign In'}
                  </button>
                </form>
              )}
            </div>
          )}

          {step === 1.5 && (
            <div className="max-w-md mx-auto text-center space-y-6 animate-fade-in">
              <ShieldCheck className="w-20 h-20 mx-auto text-[#D12B2E]" />
              <h3 className="text-2xl font-black text-slate-800">Verify your Account</h3>
              <p className="text-sm font-medium text-slate-500 px-4">We've sent a secure passcode to your contact method. Please enter it below to verify your account.</p>
              
              <form onSubmit={handleVerify} className="space-y-6 pt-4">
                <InputField label="Verification Code" name="verificationCode" value={verificationCode} onChange={(e: any) => setVerificationCode(e.target.value)} required placeholder="e.g. 12345" className="text-center font-mono text-2xl" />
                <button type="submit" disabled={isSubmitting || !verificationCode} className="w-full h-14 rounded-xl text-sm font-black tracking-widest uppercase bg-black hover:bg-[#D12B2E] text-white transition-colors border-2 border-yellow-400 shadow-md">
                  {isSubmitting ? 'Verifying...' : 'Verify & Proceed'}
                </button>
              </form>
            </div>
          )}

          {step === 2 && (
             <div className="max-w-md mx-auto text-center space-y-6 animate-fade-in py-8">
               <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto border-2 border-yellow-400 shadow-inner">
                 <CheckCircle2 className="w-12 h-12 text-emerald-600" />
               </div>
               <h3 className="text-2xl font-black text-slate-800">Welcome Aboard!</h3>
               <p className="text-slate-600 font-medium">Your profile is configured. Taking you to your dashboard to manage and retrieve your custom risk transformation reports.</p>
             </div>
          )}

        </div>
      </div>
    </div>
  );
}
