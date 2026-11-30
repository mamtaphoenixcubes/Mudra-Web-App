
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PaymentSuccessPage from "../../components/PaymentStatus/PaymentSuccessPage";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function PaymentStatus() {
  const router = useRouter();

  const [paymentResponse, setPaymentResponse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        const params = new URLSearchParams(window.location.search);

        const checkoutSessionId =
          params.get("session_id") ||
          params.get("checkoutSessionId") ||
          params.get("checkout_session_id");

        if (params.get("payment") === "cancelled") {
          setError("Your payment was cancelled.");
          return;
        }

        // STRIPE PAYMENT VERIFICATION
        if (checkoutSessionId) {
          if (!API_BASE) {
            throw new Error("API URL is not configured.");
          }

          const token =
            localStorage.getItem("token") ||
            sessionStorage.getItem("token");

          const response = await fetch(
            `${API_BASE}/payments/stripe/verify`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                ...(token
                  ? { Authorization: `Bearer ${token}` }
                  : {}),
              },
              body: JSON.stringify({
                checkoutSessionId,
              }),
            }
          );

          const result = await response.json();

          if (!response.ok || !result.success) {
            throw new Error(
              result.message || "Stripe payment verification failed."
            );
          }

          const verifiedResponse = {
            ...result,
            paymentGateway: "STRIPE",
          };

          sessionStorage.setItem(
            "paymentResponse",
            JSON.stringify(verifiedResponse)
          );

          setPaymentResponse(verifiedResponse);

          window.history.replaceState(
            {},
            document.title,
            window.location.pathname
          );

          return;
        }

        // RAZORPAY OR PREVIOUSLY VERIFIED PAYMENT
        const storedResponse =
          sessionStorage.getItem("paymentResponse");

        if (storedResponse) {
          const parsedResponse = JSON.parse(storedResponse);

          const paymentData = parsedResponse?.data || {};

          const gateway =
            parsedResponse.paymentGateway ||
            (paymentData.stripeCheckoutSessionId
              ? "STRIPE"
              : "RAZORPAY");

          setPaymentResponse({
            ...parsedResponse,
            paymentGateway: gateway,
          });
        } else {
          setError("Payment details not found.");
        }
      } catch (err) {
        console.error("Payment verification error:", err);

        setError(
          err instanceof Error
            ? err.message
            : "Unable to verify payment."
        );
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />

        <p className="text-sm text-gray-600">
          Verifying your payment. Please wait...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-red-500">{error}</p>

        <button
          onClick={() => router.push("/subscription")}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white"
        >
          Back to Subscription
        </button>
      </div>
    );
  }

  return (
    <PaymentSuccessPage paymentResponse={paymentResponse} />
  );
}
