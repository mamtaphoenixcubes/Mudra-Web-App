
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { useRouter } from "next/navigation";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function StripePayment({
  profileDocumentId,
  subscriptionPlanDocumentId,
  buttonText = "Continue with Stripe",
  className = "",
  style,
  disabled = false,
  renderButton = true,
}: {
  profileDocumentId?: string | null;
  subscriptionPlanDocumentId?: string | null;
  buttonText?: string;
  className?: string;
  style?: CSSProperties;
  disabled?: boolean;
  renderButton?: boolean;
}) {
  const router = useRouter();

  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  // Prevent duplicate verification calls
  const verifyingRef = useRef<string | null>(null);

  const getTokenHeaders = useCallback(() => {
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    return {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
  }, []);

  // Verify successful Stripe payment
  const verifyCheckout = useCallback(
    async (checkoutSessionId: string) => {
      if (!API_BASE || verifyingRef.current === checkoutSessionId) {
        return;
      }

      verifyingRef.current = checkoutSessionId;
      setBusy(true);
      setMessage("");

      try {
        const response = await fetch(
          `${API_BASE}/payments/stripe/verify`,
          {
            method: "POST",
            headers: getTokenHeaders(),
            body: JSON.stringify({
              checkoutSessionId,
              profileDocumentId,
              subscriptionPlanDocumentId,
            }),
          }
        );

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Payment verification failed."
          );
        }

        // Store the complete verification response
        sessionStorage.setItem(
          "paymentResponse",
          JSON.stringify(result)
        );

        sessionStorage.removeItem("stripeCheckoutSessionId");

        // Remove Stripe query parameters
        window.history.replaceState(
          {},
          document.title,
          window.location.pathname
        );

        // Navigate to payment success page
        router.replace("/PaymentStatus");
      } catch (error) {
        verifyingRef.current = null;

        setMessage(
          error instanceof Error
            ? error.message
            : "Unable to verify Stripe payment."
        );
      } finally {
        setBusy(false);
      }
    },
    [
      getTokenHeaders,
      profileDocumentId,
      subscriptionPlanDocumentId,
      router,
    ]
  );

  // Automatically verify when Stripe redirects back
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const checkoutSessionId =
      params.get("session_id") ||
      params.get("checkoutSessionId") ||
      params.get("checkout_session_id");

    if (checkoutSessionId) {
      verifyCheckout(checkoutSessionId);
    }
  }, [verifyCheckout]);

  // Create Stripe Checkout Session
  const pay = async () => {
    if (!profileDocumentId || !subscriptionPlanDocumentId) {
      setMessage("Missing profile or subscription information.");
      return;
    }

    if (!API_BASE) {
      setMessage("API URL is not configured.");
      return;
    }

    if (busy) return;

    setBusy(true);
    setMessage("");

    try {
      const response = await fetch(
        `${API_BASE}/payments/stripe/checkout`,
        {
          method: "POST",
          headers: getTokenHeaders(),
          body: JSON.stringify({
            profileDocumentId,
            subscriptionPlanDocumentId,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Could not create Stripe checkout session."
        );
      }

      const data = result.data || result;

      const checkoutUrl =
        data.url ||
        data.checkoutUrl ||
        data.checkout_url ||
        data.sessionUrl ||
        result.url;

      const checkoutSessionId =
        data.checkoutSessionId ||
        data.checkout_session_id ||
        data.sessionId ||
        data.session_id ||
        data.id;

      if (!checkoutUrl) {
        throw new Error("Stripe Checkout URL was not returned.");
      }

      if (checkoutSessionId) {
        sessionStorage.setItem(
          "stripeCheckoutSessionId",
          checkoutSessionId
        );
      }

      // Redirect to Stripe hosted checkout
      window.location.assign(checkoutUrl);

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Could not start Stripe payment."
      );

      setBusy(false);
    }
  };

  return (
    <div className="w-full">
      {renderButton && (
        <button
          type="button"
          onClick={pay}
          disabled={
            busy ||
            disabled ||
            !profileDocumentId ||
            !subscriptionPlanDocumentId
          }
          className={className}
          style={style}
        >
          {busy ? "Processing..." : buttonText}
        </button>
      )}

      {busy && (
        <p className="mt-2 text-sm text-gray-500">
          {new URLSearchParams(
            typeof window !== "undefined"
              ? window.location.search
              : ""
          ).has("session_id")
            ? "Verifying your payment..."
            : "Redirecting to Stripe..."}
        </p>
      )}

      {message && (
        <p className="mt-2 text-xs text-red-500">
          {message}
        </p>
      )}
    </div>
  );
}
