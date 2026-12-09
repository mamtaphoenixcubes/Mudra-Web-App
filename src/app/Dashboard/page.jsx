"use client";

import { useCallback, useEffect, useState } from "react";

import WellnessCategories from "../../components/Dashboard/WellnessCategories";
import DashboardHero from "../../components/Dashboard/DashboardHero";
import ProgressDashboard from "../../components/Dashboard/ProgressDashboard";
import DashboardOverview from "../../components/Dashboard/DashboardOverview";

import { useAuthStore } from "../../store/useAuthStore";
import { progressInsightService } from "../../services/apiService";

export default function Dashboard() {
  const { user } = useAuthStore();

  const profileDocumentId = user?.id;
  const [distributionData, setDistributionData] = useState(null);
  const [summaryData, setSummaryData] = useState(null);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [userGoal, setUserGoal] = useState(null);

  const fetchUserGoal = useCallback(async () => {
    if (!profileDocumentId) return;

    try {
      const response = await progressInsightService.getUserGoal(profileDocumentId);
      setUserGoal(
        response?.data?.data ||
        response?.data ||
        response ||
        null
      );
    } catch (error) {
      console.error("User Goal API Error:", error?.response?.data || error.message);
    }
  }, [profileDocumentId]);

  const fetchSummary = useCallback(
    async (range = "This Week") => {
      if (!profileDocumentId) return;

      const typeByRange = {
        "This Week": "weekly",
        "This Month": "monthly",
        "Last 30 Days": "monthly",
        "This Year": "yearly",
        "All Time": "all",
      };

      try {
        setSummaryLoading(true);
        await fetchUserGoal();
        const response = await progressInsightService.getSummary(
          profileDocumentId,
          typeByRange[range] || "weekly"
        );

        setSummaryData(
          response?.data?.data ||
          response?.data ||
          response ||
          null
        );
      } catch (error) {
        console.error("Progress Summary API Error:", error?.response?.data || error.message);
      } finally {
        setSummaryLoading(false);
      }
    },
    [profileDocumentId, fetchUserGoal]
  );

  useEffect(() => {
    if (!profileDocumentId) return;

    const fetchDistribution = async () => {
      try {
        await fetchSummary("This Week");

        const response =
          await progressInsightService.getDistribution(profileDocumentId);

        if (response?.success) {
          setDistributionData(response.data);
        }
      } catch (error) {
        console.error(
          "Distribution API Error:",
          error?.response?.data || error.message
        );
      }
    };

    fetchDistribution();
  }, [profileDocumentId, fetchSummary]);

  return (
    <main>
      <DashboardHero />
      <WellnessCategories />

      <ProgressDashboard
        distributionData={distributionData}
        summaryData={summaryData}
        summaryLoading={summaryLoading}
        onRangeChange={fetchSummary}
        userGoal={userGoal}
      />

      <DashboardOverview />
    </main>
  );
}