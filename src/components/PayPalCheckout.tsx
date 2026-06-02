import type React from "react";
import { useMemo, useState, useEffect } from "react";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

type Props = {
  paypalClientId?: string;
  amountCents: number;
  currency?: string;
  jobId?: string;
  milestoneId?: string;
  note?: string;
  onSuccess?: (details: any) => void;
  onError?: (err: any) => void;
};

export default function PayPalCheckout(props: Props) {
  const currency = (props.currency || "USD").toUpperCase();
  const [busy, setBusy] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [clientId, setClientId] = useState<string | null>(null);
  const [apiBase, setApiBase] = useState<string>("");

  useEffect(() => {
    // Get API base URL from environment
    const base = (import.meta as any).env?.VITE_API_BASE || 
                 (window as any).ENV?.VITE_API_BASE ||
                 "";
    
    // For local development, use empty string for same-origin proxy
    const isLocal = window.location.hostname === 'localhost' || 
                    window.location.hostname === '127.0.0.1';
    
    setApiBase(isLocal ? '' : base);
    
    const id = props.paypalClientId || 
               (import.meta as any).env?.VITE_PAYPAL_CLIENT_ID ||
               (window as any).ENV?.VITE_PAYPAL_CLIENT_ID;
    
    if (id && !id.includes('$VITE')) {
      setClientId(id);
      setErrMsg(null);
    } else {
      setClientId("test"); // Default to sandbox test mode instead of showing error
    }
  }, [props.paypalClientId]);

  const options = useMemo(
    () => ({
      clientId: clientId || "test",
      currency,
      intent: "capture" as const,
      "enable-funding": "paypal,venmo",
    }),
    [clientId, currency]
  );

  if (!Number.isFinite(props.amountCents) || props.amountCents <= 0) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
        Invalid amount
      </div>
    );
  }

  return (
    <div className="p-4">
      {errMsg && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
          {errMsg}
        </div>
      )}

      <PayPalScriptProvider options={options}>
        <PayPalButtons
          style={{ layout: "vertical", shape: "pill", color: "black" }}
          disabled={busy}
          createOrder={async (data, actions) => {
            setErrMsg(null);
            return actions.order.create({
              intent: "CAPTURE",
              purchase_units: [
                {
                  amount: {
                    currency_code: currency,
                    value: (props.amountCents / 100).toFixed(2),
                  },
                  description: props.note || "AI Jobs Transformation Payment",
                },
              ],
            });
          }}
          onApprove={async (data, actions) => {
            setErrMsg(null);
            setBusy(true);
            try {
              if (actions.order) {
                 const details = await actions.order.capture();
                 props.onSuccess?.(details);
              } else {
                 throw new Error("Order capture failed.");
              }
            } catch (e: any) {
              setErrMsg(e?.message || "Payment failed");
              props.onError?.(e);
            } finally {
              setBusy(false);
            }
          }}
          onError={() => {
            setErrMsg("Payment gateway error occurred");
          }}
          onCancel={() => {
            setErrMsg("Payment cancelled");
          }}
        />
      </PayPalScriptProvider>
    </div>
  );
}
