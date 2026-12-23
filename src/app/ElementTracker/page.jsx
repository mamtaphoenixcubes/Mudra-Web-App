"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import SuggestedMudrasElement from "../../components/ElementTracker/SuggestedMudrasElement";
import ElementTrackerHome from "../../components/ElementTracker/ElementTrackerHome";
import RecommendedSessions from "../../components/ElementTracker/RecommendedSessions";
import { elementTrackerService } from "../../services/apiService";
import useAuthStore from "../../store/useAuthStore";

const hasActiveSubscription = (user) => {
    const transactions =
        user?.payment_transactions ||
        user?.paymentTransactions ||
        [];

    const hasSuccessfulTransaction = transactions.some((transaction) => {
        const status = String(
            transaction?.PaymentStatus ||
            transaction?.paymentStatus ||
            transaction?.status ||
            ""
        ).toUpperCase();

        return status === "SUCCESS" || Boolean(transaction?.RazorpayPaymentId || transaction?.razorpayPaymentId);
    });

    const subscriptionType = String(
        user?.subscriptionType ||
        user?.subscription_type ||
        ""
    ).toUpperCase();

    return hasSuccessfulTransaction || ["PAID", "PREMIUM", "LIFETIME", "ACTIVE"].includes(subscriptionType);
};

export default function ElementTracker() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const trackingIdFromRoute = searchParams.get("trackingId");
    const { isLoggedIn, user } = useAuthStore();
    const isSubscribed = hasActiveSubscription(user);
    const [tracking, setTracking] = useState(null);
    const [recommendations, setRecommendations] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchTracking = async () => {
            if (!isLoggedIn) {
                router.replace("/Login");
                return;
            }

            const trackings =
                user?.element_trackings ||
                user?.elementTrackings ||
                [];


            const latestTracking = [...trackings].sort((a, b) =>
                new Date(b.CompletedAt || b.UpdatedAt || b.createdAt || 0) -
                new Date(a.CompletedAt || a.UpdatedAt || a.createdAt || 0)
            )[0];

            const trackingId = trackingIdFromRoute || latestTracking?.documentId || latestTracking?.id;

            if (!trackingId) {
                setError("Element tracking details could not be found.");
                setLoading(false);
                return;
            }

            try {
                setLoading(true);
                setError("");

                const response = await elementTrackerService.getElementTracking(trackingId);
                const trackingData =
                    response?.data?.data ||
                    response?.data ||
                    response;

                setTracking(trackingData?.attributes || trackingData);

                const profileDocumentId =
                    user?.profileDocumentId ||
                    user?.profileDocId ||
                    user?.id ||
                    user?.appProfileDocumentId ||
                    user?.appProfile?.documentId ||
                    (typeof user?.id === "string" || typeof user?.id === "number" ? String(user.id) : null);

                if (isSubscribed && profileDocumentId) {
                    try {
                        const recommendationsResponse =
                            await elementTrackerService.getProfileRecommendations(profileDocumentId);

                        const recommendationsData =
                            recommendationsResponse?.data?.data ||
                            recommendationsResponse?.data ||
                            recommendationsResponse;

                        setRecommendations(recommendationsData?.data || recommendationsData);
                    } catch (recommendationsError) {
                        console.warn("Unable to load profile recommendations:", recommendationsError);
                    }
                }
            } catch (fetchError) {
                setError(
                    fetchError?.response?.data?.message ||
                    fetchError?.message ||
                    "Unable to load your element tracking details."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchTracking();
    }, [isLoggedIn, user, router, trackingIdFromRoute, isSubscribed]);

    if (loading) {
        return (
            <main className="flex min-h-[320px] items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-[#9B80F9]" />
                    <p className="mt-4 text-sm text-gray-500">Loading your element tracker...</p>
                </div>
            </main>
        );
    }

    if (error) {
        return (
            <main className="flex min-h-[320px] flex-col items-center justify-center px-5">
                <p className="text-center text-red-500">{error}</p>
                <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="mt-4 rounded-lg bg-[#9B80F9] px-6 py-2 text-white"
                >
                    Try Again
                </button>
            </main>
        );
    }

    return (
        <main>
            <ElementTrackerHome trackingData={tracking} />
            <SuggestedMudrasElement recommendations={recommendations} isSubscribed={isSubscribed} />
            <RecommendedSessions recommendations={recommendations} isSubscribed={isSubscribed} />
        </main>
    );
}