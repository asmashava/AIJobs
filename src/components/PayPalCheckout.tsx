import React, { useMemo, useState, useEffect } from "react";
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";

type Props = {
  storeId: string;
  cart: any[];
  customerName: string;
  customerEmail: string;
  fulfillment: string;
  shippingAddress: string;
  amount: number;
  onSuccess?: (details: any) => void;
  onError?: (err: any) => void;
};

export default function PayPalCheckout(props: Props) {
  const currency = "USD";
  const [busy, setBusy] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const [clientId, setClientId] = useState<string | null>(null);
  const [loadingConfig, setLoadingConfig] = useState(true);
  
  useEffect(() => {
    let id = (import.meta as any).env?.VITE_PAYPAL_CLIENT_ID ||
               (window as any).ENV?.VITE_PAYPAL_CLIENT_ID;
    
    if (id && !id.includes('$VITE')) {
      setClientId(id);
      setErrMsg(null);
      setLoadingConfig(false);
    } else {
      // try to fetch from server if it wasn't exposed to the client
      fetch('/api/payments/paypal/config')
        .then(res => res.json())
        .then(data => {
          if (data.clientId) {
            setClientId(data.clientId);
            setErrMsg(null);
          } else {
            setErrMsg("PayPal client ID not configured");
          }
        })
        .catch(() => {
          setErrMsg("PayPal client ID not configured");
        })
        .finally(() => {
          setLoadingConfig(false);
        });
    }
  }, []);

  const createOrderUrl = '/api/payments/paypal/create-order';
  const captureOrderUrl = '/api/payments/paypal/capture-order';

  const options = useMemo(
    () => ({
      clientId: clientId || "sb",
      currency,
      intent: "capture" as const,
      "enable-funding": "paypal,venmo",
    }),
    [clientId, currency]
  );

  if (loadingConfig) {
    return (
      <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-center text-sm text-slate-500">
        Loading payment provider...
      </div>
    );
  }

  if (!clientId) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-center">
        <div className="text-sm text-yellow-800 font-semibold mb-2">
          ⚠️ PayPal Client ID Not Configured
        </div>
        <p className="text-xs text-yellow-700 mb-4">Set VITE_PAYPAL_CLIENT_ID in your environment variables to enable live PayPal checkout.</p>
        <button 
          onClick={async () => {
             // Mock bypass for testing when no client ID
             props.onSuccess?.({ mock: true, orderID: "MOCK_ORDER_" + Date.now() });
          }}
          className="w-full h-10 bg-slate-900 text-white rounded-lg text-sm font-semibold hover:bg-slate-800"
        >
          Simulate Payment (Mock Mode)
        </button>
      </div>
    );
  }

  if (!Number.isFinite(props.amount) || props.amount <= 0) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700">
        Invalid amount
      </div>
    );
  }

  return (
    <div className="p-0">
      {errMsg && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
          {errMsg}
        </div>
      )}

      <PayPalScriptProvider options={options}>
        <PayPalButtons
          style={{ layout: "vertical", shape: "rect", color: "blue" }}
          disabled={busy}
          createOrder={async () => {
             setErrMsg(null);
             setBusy(true);
             try {
               const res = await fetch(createOrderUrl, {
                 method: "POST",
                 headers: { "Content-Type": "application/json" },
                 body: JSON.stringify({
                   storeId: props.storeId,
                   cart: props.cart,
                   customerName: props.customerName,
                   customerEmail: props.customerEmail,
                   fulfillment: props.fulfillment,
                   shippingAddress: props.shippingAddress
                 }),
               });
               
               const json = await res.json();
               if (!res.ok || !json?.orderId) {
                 throw new Error(json?.error || "Failed to create order");
               }
               return json.orderId as string;
             } catch (error: any) {
               setErrMsg(error?.message || "Failed to create order");
               throw error;
             } finally {
               setBusy(false);
             }
          }}
          onApprove={async (data) => {
             setErrMsg(null);
             setBusy(true);
             try {
               const res = await fetch(captureOrderUrl, {
                 method: "POST",
                 headers: { "Content-Type": "application/json" },
                 body: JSON.stringify({ orderId: data.orderID }),
               });
               
               const json = await res.json();
               if (!res.ok) {
                 throw new Error(json?.error || "Failed to capture order");
               }
               
               props.onSuccess?.(json);
             } catch (e: any) {
               setErrMsg(e?.message || "Payment failed");
               props.onError?.(e);
             } finally {
               setBusy(false);
             }
          }}
          onError={() => {
            setErrMsg("PayPal runtime error occurred");
          }}
          onCancel={() => {
            setErrMsg("Payment cancelled by user");
          }}
        />
      </PayPalScriptProvider>
    </div>
  );
}
