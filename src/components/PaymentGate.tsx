import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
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
  const [loading, setLoading] = useState(false);
  const [selectedGateway, setSelectedGateway] = useState<"paypal" | "gotyme" | null>(null);

  if (!profile) {
    return <Navigate to="/" replace />;
  }

  const handlePayPalSuccess = async (details: any) => {
    setLoading(true);
    try {
      const response = await fetch("/api/transform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, gateway: "paypal" }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch transformation");
      }

      const data = await response.json();
      setTransformedJob(data);
      navigate("/result");
    } catch (error) {
      console.error(error);
      alert("Payment successful, but failed to generate transformation. Please contact support.");
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSimulation = async () => {
    if (!selectedGateway || selectedGateway === "paypal") return;
    
    setLoading(true);

    if (selectedGateway === "gotyme") {
      try {
        const payResponse = await fetch("/api/gotyme/paylink", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ profile }),
        });
        
        const payData = await payResponse.json();
        
        if (payResponse.ok && payData.paylinkUrl) {
          // If we successfully generated a live link, redirect to it!
          window.location.href = payData.paylinkUrl;
          return;
        } else {
          console.warn("GoTyme API failed (likely missing credentials), falling back to simulation.", payData);
        }
      } catch (error) {
        console.error("Error creating GoTyme paylink", error);
        // Fallback to simulation
      }
    }

    // Simulate payment delay (fallback for when API keys are missing/invalid)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    try {
      const response = await fetch("/api/transform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile, gateway: selectedGateway }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch transformation");
      }

      const data = await response.json();
      setTransformedJob(data);
      navigate("/result");
    } catch (error) {
      console.error(error);
      alert("Payment successful, but failed to generate transformation. Please contact support.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Unlock Transformation Path</h2>
          <p className="text-slate-600 mt-2">
            Choose your payment method to receive your personalized AI career transition plan.
          </p>
        </div>

        <div className="space-y-4 mb-8">
          {/* PayPal */}
          <div
            onClick={() => setSelectedGateway("paypal")}
            className={`p-4 border rounded-lg cursor-pointer transition-all ${
              selectedGateway === "paypal"
                ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600"
                : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-slate-900">International Payments</h3>
                <p className="text-sm text-slate-500">Currency: USD 20.00</p>
              </div>
              <div className="text-blue-600 font-bold italic text-xl tracking-tighter">PayPal</div>
            </div>
            
            {selectedGateway === "paypal" && (
               <div className="mt-4 pt-4 border-t border-slate-200">
                  <PayPalCheckout 
                    amountCents={2000} 
                    currency="USD"
                    onSuccess={handlePayPalSuccess}
                  />
               </div>
            )}
          </div>

          {/* GoTyme */}
          <div
            onClick={() => setSelectedGateway("gotyme")}
            className={`p-4 border rounded-lg cursor-pointer transition-all ${
              selectedGateway === "gotyme"
                ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600"
                : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
            }`}
          >
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-semibold text-slate-900">South Africa and SADC Region</h3>
                <p className="text-sm text-slate-500">Currency: ZAR</p>
              </div>
              <div className="text-teal-600 font-bold text-lg">GoTyme.co.za</div>
            </div>
          </div>
        </div>

        {selectedGateway !== "paypal" && (
          <button
            onClick={handlePaymentSimulation}
            disabled={!selectedGateway || loading}
            className="w-full py-4 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? "Processing..." : selectedGateway ? "Pay with GoTyme" : "Select a Payment Method"}
          </button>
        )}
        
        <p className="text-center text-xs text-slate-400 mt-4">
          This is a direct payment simulation. Real systems would redirect to the respective gateway.
        </p>
      </div>
    </div>
  );
}
