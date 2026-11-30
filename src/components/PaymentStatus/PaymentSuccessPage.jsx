
"use client";

import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  ReceiptText,
  Crown,
  Home,
} from "lucide-react";

const formatAmount = (amount, currency = "INR") => {
  if (amount === undefined || amount === null) return "—";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
};

export default function PaymentSuccessPage({ paymentResponse }) {
  const router = useRouter();

  const payment = paymentResponse?.data;

  if (!payment) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-[#F9F7FF] px-5">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-[#30245C]">
            Payment details unavailable
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            We couldn't retrieve your payment information.
          </p>

          <button
            onClick={() => router.push("/")}
            className="mt-5 rounded-lg bg-[#9A85FE] px-6 py-3 text-white"
          >
            Go Home
          </button>
        </div>
      </section>
    );
  }

  // Detect payment gateway
  const isStripe =
    paymentResponse.paymentGateway === "STRIPE" ||
    Boolean(payment.stripeCheckoutSessionId);

  const gatewayName = isStripe ? "Stripe" : "Razorpay";

  const isSuccess = payment.paymentStatus === "SUCCESS";

  const planName =
    payment.planType === "LIFETIME"
      ? "Lifetime Membership"
      : payment.planType || "Membership";

  const subscriptionStatus =
    payment.subscriptionStatus ||
    (isSuccess ? "Confirmed" : "Not confirmed");

  const orderReference = payment.razorpayOrderId;

  return (
    <main className="min-h-screen bg-[#F9F7FF] px-4 py-12 sm:px-6 lg:py-16">
      <div className="mx-auto max-w-3xl">

        {/* Success Header */}
        <div className="text-center">
          <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#E9E3FF]">
            {isSuccess ? (
              <CheckCircle2
                size={46}
                className="text-[#8D72F5]"
                strokeWidth={1.8}
              />
            ) : (
              <ReceiptText
                size={42}
                className="text-[#8D72F5]"
              />
            )}
          </div>

          <p className="mb-2 text-sm font-semibold uppercase tracking-[2px] text-[#927AF0]">
            {isSuccess ? "Payment Confirmed" : "Payment Status"}
          </p>

          <h1 className="text-3xl font-bold text-[#30245C] sm:text-4xl">
            {isSuccess
              ? "Thank You for Your Payment!"
              : "Payment Not Completed"}
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            {isSuccess
              ? "Your payment has been successfully verified. Your Mudras membership is now ready. Start exploring your wellness journey!"
              : "Your payment could not be confirmed. Please check your payment details or contact our support team."}
          </p>
        </div>

        {/* Payment Details Card */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#E9E2FF] bg-white shadow-[0_8px_35px_rgba(105,82,180,0.08)]">

          {/* Amount Header */}
          <div className="bg-[#9A85FE] px-6 py-6 text-white sm:px-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-white/80">
                  Amount Paid
                </p>

                <h2 className="mt-2 text-3xl font-bold">
                  {formatAmount(
                    payment.amount,
                    payment.currency
                  )}
                </h2>
              </div>

              <div className="rounded-xl bg-white/20 p-3">
                <CreditCard size={30} />
              </div>
            </div>
          </div>

          <div className="space-y-5 p-6 sm:p-8">

            {/* Membership Information */}
            <div className="flex items-center gap-4 rounded-xl bg-[#F5F1FF] p-4">
              <div className="rounded-full bg-white p-3">
                <Crown className="text-[#927AF0]" size={25} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500">
                  Your Membership
                </p>

                <h3 className="mt-1 font-bold text-[#30245C]">
                  {planName}
                </h3>
              </div>

              <span className="rounded-full bg-[#E2F8EA] px-3 py-1 text-xs font-semibold text-green-700">
                {subscriptionStatus}
              </span>
            </div>

            {/* Transaction Details */}
            <div>
              <h3 className="mb-4 font-bold text-[#30245C]">
                Transaction Details
              </h3>

              <div className="space-y-4">

                {/* Payment Status */}
                <div className="flex flex-col justify-between gap-1 border-b border-gray-100 pb-3 sm:flex-row">
                  <span className="text-sm text-gray-500">
                    Payment Status
                  </span>

                  <span
                    className={`text-sm font-semibold ${
                      isSuccess
                        ? "text-green-600"
                        : "text-red-500"
                    }`}
                  >
                    {payment.paymentStatus || "UNKNOWN"}
                  </span>
                </div>

                {/* Payment Gateway */}
                <div className="flex flex-col justify-between gap-1 border-b border-gray-100 pb-3 sm:flex-row">
                  <span className="text-sm text-gray-500">
                    Payment Gateway
                  </span>

                  <span className="text-sm font-semibold text-[#30245C]">
                    {gatewayName}
                  </span>
                </div>

                {/* Billing Type */}
                <div className="flex flex-col justify-between gap-1 border-b border-gray-100 pb-3 sm:flex-row">
                  <span className="text-sm text-gray-500">
                    Billing Type
                  </span>

                  <span className="text-sm font-semibold text-[#30245C]">
                    {payment.billingType || "—"}
                  </span>
                </div>

                {/* Plan Type */}
                <div className="flex flex-col justify-between gap-1 border-b border-gray-100 pb-3 sm:flex-row">
                  <span className="text-sm text-gray-500">
                    Plan Type
                  </span>

                  <span className="text-sm font-semibold text-[#30245C]">
                    {payment.planType || "—"}
                  </span>
                </div>

                {/* Transaction Document ID */}
                {payment.paymentTransactionDocumentId && (
                  <div className="flex flex-col justify-between gap-1 border-b border-gray-100 pb-3 sm:flex-row">
                    <span className="text-sm text-gray-500">
                      Transaction Reference
                    </span>

                    <span className="break-all text-sm font-medium text-[#30245C] sm:max-w-[60%] sm:text-right">
                      {payment.paymentTransactionDocumentId}
                    </span>
                  </div>
                )}

               {/* Razorpay Payment ID Only */}
            {!isStripe && payment.razorpayPaymentId && (
              <div className="flex flex-col justify-between gap-1 border-b border-gray-100 pb-3 sm:flex-row">
                <span className="text-sm text-gray-500">
                  Razorpay Payment ID
                </span>

                <span className="break-all text-sm font-medium text-[#30245C] sm:max-w-[60%] sm:text-right">
                  {payment.razorpayPaymentId}
                </span>
              </div>
            )}

                {/* Razorpay Order ID - Razorpay only */}
                {!isStripe && orderReference && (
                  <div className="flex flex-col justify-between gap-1 border-b border-gray-100 pb-3 sm:flex-row">
                    <span className="text-sm text-gray-500">
                      Razorpay Order ID
                    </span>

                    <span className="break-all text-sm font-medium text-[#30245C] sm:max-w-[60%] sm:text-right">
                      {orderReference}
                    </span>
                  </div>
                )}

                {/* Subscription Document ID */}
                {payment.userSubscriptionDocumentId && (
                  <div className="flex flex-col justify-between gap-1 sm:flex-row">
                    <span className="text-sm text-gray-500">
                      Subscription Reference
                    </span>

                    <span className="break-all text-sm font-medium text-[#30245C] sm:max-w-[60%] sm:text-right">
                      {payment.userSubscriptionDocumentId}
                    </span>
                  </div>
                )}

              </div>
            </div>

            {/* Security Note */}
            <div className="flex gap-3 rounded-xl bg-[#F5F1FF] p-4">
              <ShieldCheck
                size={22}
                className="shrink-0 text-[#927AF0]"
              />

              <p className="text-xs leading-6 text-gray-600">
                Your {gatewayName} transaction has been securely
                verified. Keep your payment details for future
                reference.
              </p>
            </div>

          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">

          <button
            onClick={() => router.push("/Home")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#9A85FE] px-8 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#866CEB] hover:shadow-lg"
          >
            <Home size={17} />
            Go to Home
          </button>

          <button
            onClick={() => router.push("/Profile")}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#9A85FE] bg-white px-8 py-3.5 text-sm font-semibold text-[#8065D9] transition-all hover:bg-[#F2EDFF]"
          >
            Explore Your Account
            <ArrowRight size={17} />
          </button>

        </div>

        <p className="mt-8 text-center text-xs text-gray-500">
          Thank you for choosing Mudras. Balance within. Transform life.
        </p>

      </div>
    </main>
  );
}
