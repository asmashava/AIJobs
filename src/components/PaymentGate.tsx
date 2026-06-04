import { useNavigate } from "react-router-dom";
import { Navigate } from "react-router-dom";
import type { JobProfile, TransformedJob } from "../types";
import PayPalCheckout from "./PayPalCheckout";

export default function PaymentGate({
  profile,
  setTransformedJob,
}: {
  profile: JobProfile | null;
  setTransformedJob: (job: TransformedJob) => void;
}) {
  const navigate = useNavigate();

  if (!profile) {
    return <Navigate to="/" replace />;
  }

  const handlePaymentSuccess = (details: any) => {
    // Save profile to local storage so PaymentSuccess can use it
    localStorage.setItem('aijobs_pending_profile', JSON.stringify(profile));
    navigate("/payment/success");
  };

  const handlePaymentError = (err: any) => {
    navigate("/payment/cancel");
  };

  return (
    <div className="max-w-xl mx-auto my-12 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl border-2 border-slate-200">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-[#D12B2E]">Unlock Transformation Path</h2>
          <p className="text-slate-600 mt-2 font-medium">
            Checkout to receive your personalized AI career transition plan.
          </p>
        </div>

        <div className="space-y-8 mb-8">
          {/* Cart Item Info */}
          <div className="flex flex-col md:flex-row items-center gap-6 p-6 border-2 border-slate-100 rounded-xl bg-slate-50">
            <div className="w-32 h-32 shrink-0 bg-white rounded-lg shadow-sm overflow-hidden border border-slate-200 flex items-center justify-center">
               <img 
                 src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=300&auto=format&fit=crop" 
                 alt="Personal AI Transition Plan" 
                 className="w-full h-full object-cover"
               />
            </div>
            <div className="flex-1 text-center md:text-left">
               <h3 className="text-xl font-bold text-slate-900 mb-2">Personal AI Transition Plan</h3>
               <p className="text-slate-500 text-sm mb-2">Comprehensive AI career transition strategy, customized for your background.</p>
               <div className="inline-block px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded-full">One-time payment: $10.00</div>
            </div>
          </div>

          <div className="space-y-4">
             <PayPalCheckout
               storeId="aijobs-kaziwai"
               cart={[{ id: "ai-transition-plan", name: "Personal AI Transition Plan", price: 10.00, quantity: 1 }]}
               customerName={profile.skills?.join(", ") || "Customer"}
               customerEmail="user@example.com"
               fulfillment="DIGITAL"
               shippingAddress=""
               amount={10.00}
               onSuccess={handlePaymentSuccess}
               onError={handlePaymentError}
             />
          </div>
        </div>
      </div>
    </div>
  );
}
