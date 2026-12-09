
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import PricingSection from "../../components/PricingMembership/PricingSection";
import PricingMembershipHero from "../../components/PricingMembership/PricingMembershipHero";
import CompletePracticeSection from "../../components/PricingMembership/CompletePracticeSection";
import ExperiencetheFullPower from "../../components/PricingMembership/ExperiencetheFullPower";

import { subscriptionService } from "../../services/apiService";
import { useAuthStore } from "../../store/useAuthStore";

export default function PricingMembership() {
  const router = useRouter();

  const { user } = useAuthStore();

  const [subscriptionPlans, setSubscriptionPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  useEffect(() => {
console.log(user,"user.payment_transactions");

    // Check authenticated user's payment transactions
    if (user) {
      const hasPaymentTransaction =
        Array.isArray(user.payment_transactions) &&
        user.payment_transactions.length > 0;

      if (hasPaymentTransaction) {
        router.replace("/Dashboard");
        return;
      }
    }

    setCheckingAuth(false);
  }, [user, router]);

  useEffect(() => {
    // Don't fetch plans if redirecting to dashboard
    if (checkingAuth) return;

    const fetchSubscriptionPlans = async () => {
      try {
        setLoading(true);

        const response =
          await subscriptionService.getSubscriptionPlans();

        const plans = Array.isArray(response?.data)
          ? response.data
          : [];

        setSubscriptionPlans(
          plans
            .filter((plan) => plan.IsActive)
            .sort((a, b) => a.SortOrder - b.SortOrder)
        );
      } catch (err) {
        console.error("Subscription Plans API Error:", err);

        setError(
          err.response?.data?.message ||
          err.message ||
          "Failed to fetch subscription plans"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSubscriptionPlans();
  }, [checkingAuth]);

  // Prevent pricing page flash while checking authentication
  if (checkingAuth) {
    return null;
  }

  // Prevent rendering while redirecting
  if (
    user &&
    Array.isArray(user.payment_transactions) &&
    user.payment_transactions.length > 0
  ) {
    return null;
  }

  return (
    <main>
      <PricingMembershipHero />

      <div className="max-w-10xl mx-auto">
        <hr className="border-t border-gray-300" />
      </div>

      <PricingSection
        plans={subscriptionPlans}
        loading={loading}
        error={error}
      />

      <div className="max-w-10xl mx-auto">
        <hr className="border-t border-gray-300" />
      </div>

      <CompletePracticeSection />

      <div className="max-w-10xl mx-auto">
        <hr className="border-t border-gray-300" />
      </div>

      <ExperiencetheFullPower />
    </main>
  );
}
