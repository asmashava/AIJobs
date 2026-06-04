import { useEffect } from "react";
import { Navigate } from "react-router-dom";

export default function PaymentCancel() {
  return <Navigate to="/" replace state={{ message: "Payment was cancelled or unsuccessful." }} />;
}
