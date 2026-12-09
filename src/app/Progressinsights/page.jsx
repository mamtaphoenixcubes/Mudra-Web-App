"use client";

import { useEffect, useState } from "react";

import Analytics from "../../components/Progressinsights/Analytics";
import Consistency from "../../components/Progressinsights/Consistency";
import Practiceanalysis from "../../components/Progressinsights/Practiceanalysis";
import ProgressInsights from "../../components/Progressinsights/Progressinsights";

import { progressInsightService } from "../../services/apiService";
import { useAuthStore } from "../../store/useAuthStore";

export default function Progressinsights() {
  const { user } = useAuthStore();

  const profileDocumentId = user?.id;

  const [overviewData, setOverviewData] = useState(null);
  const [overview, setOverview] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [userGoal, setUserGoal] = useState(null);
 const [consistent,setConsistent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analysisLoading, setAnalysisLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchSummary = async (range = "This Week") => {
    if (!profileDocumentId) return;

    const typeByRange = {
      "This Week": "weekly",
      "This Month": "monthly",
      "This Year": "yearly",
      "All Time": "all",
    };

    try {
      const summaryResponse = await progressInsightService.getSummary(
        profileDocumentId,
        typeByRange[range] || "weekly"
      );

      setOverviewData(
        summaryResponse?.data?.data ||
        summaryResponse?.data ||
        summaryResponse
      );
    } catch (err) {
      console.error("Progress Summary API Error:", err);
    }
  };

  useEffect(() => {
    if (!profileDocumentId) return;

    const fetchProgressData = async () => {
      try {
        setLoading(true);
        setAnalysisLoading(true);
        setError(null);

        // 1. Overview API
        const overviewResponse =
          await progressInsightService.getOverview(profileDocumentId);
setConsistent(overviewResponse?.data?.data || overviewResponse?.data || null);


        // 2. Distribution API
        const distributionResponse =
          await progressInsightService.getDistribution(profileDocumentId);

        setOverview(
          distributionResponse?.data?.data ||
          distributionResponse?.data ||
          distributionResponse
        );

        // 3. Analytics API
        const analysisResponse =
          await progressInsightService.getAnalytics(profileDocumentId);


        setAnalytics(
          analysisResponse?.data?.data ||
          analysisResponse?.data ||
          analysisResponse
        );

        // 4. User Goal API
        const userGoalResponse =
          await progressInsightService.getUserGoal(profileDocumentId);


        setUserGoal(
          userGoalResponse?.data?.data ||
          userGoalResponse?.data ||
          null
        );
      const summaryResponse =
        await progressInsightService.getSummary(profileDocumentId, "weekly");

      setOverviewData(summaryResponse?.data?.data || summaryResponse?.data || summaryResponse);

      } catch (err) {
        console.error("Progress Insights API Error:", err);
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
        setAnalysisLoading(false);
      }
    };

    fetchProgressData();
  }, [profileDocumentId]);

  return (
    <main>
      <ProgressInsights
        overview={overviewData}
        loading={loading}
        userGoal={userGoal}
        onRangeChange={fetchSummary}
      />

      <Practiceanalysis
        overview={overview}
        loading={loading}
      />

      <Consistency consistent={consistent} />

      <Analytics
        analysis={analytics}
        loading={analysisLoading}
        profileDocumentId={profileDocumentId}
        userGoal={userGoal}
        onGoalUpdated={async () => {
          if (!profileDocumentId) return;
          const response = await progressInsightService.getUserGoal(profileDocumentId);
          console.log("Updated User Goal API Response:", response);
          setUserGoal(response?.data?.data || response?.data || null);
        }}
      />
    </main>
  );
}
