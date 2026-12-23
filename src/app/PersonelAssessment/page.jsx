"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { elementTrackerService } from "../../services/apiService";
import useAuthStore from "../../store/useAuthStore";
import { useTheme } from "../../context/ThemeContext";

const unwrapResponseData = (response) => {
  if (response?.data?.data !== undefined) return response.data.data;
  if (response?.data !== undefined) return response.data;
  return response;
};

const getTrackingDocumentId = (tracking) =>
  tracking?.documentId ||
  tracking?.data?.documentId ||
  tracking?.id ||
  tracking?.data?.id;

export default function PersonelAssessment() {
  const router = useRouter();
  const { isLoggedIn, user } = useAuthStore();
  const { dark, textColor } = useTheme();

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [trackingId, setTrackingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const initialiseAssessment = async () => {
      if (!isLoggedIn) {
        router.replace("/Login");
        return;
      }

      const profileDocumentId =
        user?.profileDocumentId ||
        user?.profileDocId ||
        user?.documentId ||
        user?.id;

      if (!profileDocumentId) {
        setError("Your profile could not be identified.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const [trackingResponse, questionsResponse] = await Promise.all([
          elementTrackerService.startElementTracking(profileDocumentId),
          elementTrackerService.getElementTrackingQuestions(),
        ]);

        if (!isMounted) return;

        const trackingData = unwrapResponseData(trackingResponse);
        const resolvedTrackingId = getTrackingDocumentId(trackingData);
        const questionData = unwrapResponseData(questionsResponse);
        const resolvedQuestions = Array.isArray(questionData)
          ? questionData
          : Array.isArray(questionData?.data)
            ? questionData.data
            : [];

        if (!resolvedTrackingId) {
          throw new Error("Assessment tracking could not be started.");
        }

        setTrackingId(resolvedTrackingId);
        setQuestions(resolvedQuestions);
      } catch (requestError) {
        if (!isMounted) return;
        setError(
          requestError?.response?.data?.message ||
          requestError?.message ||
          "Unable to load the assessment."
        );
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    initialiseAssessment();

    return () => {
      isMounted = false;
    };
  }, [isLoggedIn, router, user]);

  const selectAnswer = (question, optionKey) => {
    setAnswers((current) => ({
      ...current,
      [question.documentId || question.id]: optionKey,
    }));
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length !== questions.length) {
      setError("Please answer every question before submitting.");
      return;
    }

    if (!trackingId) {
      setError("Assessment tracking is not available.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const answerPayload = questions.map((question) => {
        const questionId = question.documentId || question.id;

        return {
          QuestionCode: question.QuestionCode,
          SelectedOption: answers[questionId],
          tracking: trackingId,
          question: questionId,
        };
      });

      await elementTrackerService.submitElementAnswer(answerPayload);
      const completionResponse = await elementTrackerService.completeElementTracking(trackingId);
      const completedTrackingDocumentId =
        completionResponse?.data?.tracking?.documentId ||
        completionResponse?.tracking?.documentId ||
        completionResponse?.data?.documentId ||
        trackingId;

      router.push(`/ElementTracker?trackingId=${encodeURIComponent(completedTrackingDocumentId)}`);
    } catch (submitError) {
      setError(
        submitError?.response?.data?.message ||
        submitError?.message ||
        "Unable to submit the assessment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-[420px] flex items-center justify-center px-5">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-purple-200 border-t-[#9B80F9]" />
          <p className="mt-4 text-sm text-gray-500">Preparing your assessment...</p>
        </div>
      </main>
    );
  }

  const answeredCount = Object.keys(answers).length;

  return (
    <main
      className="min-h-screen px-4 py-10 sm:px-6 lg:px-8"
      style={{ backgroundColor: dark ? "#111827" : "#F7F7FA" }}
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-8 text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.22em] text-[#9B80F9]">
            Personal Assessment
          </p>
          <h1
            className="text-3xl font-bold sm:text-4xl"
            style={{ color: textColor }}
          >
            Discover Your Element Balance
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            Choose the answer that feels closest to you for each question.
          </p>
        </div>

        {questions.length > 0 && (
          <div className="mb-7">
            <div className="mb-2 flex items-center justify-between text-sm">
              <span style={{ color: textColor }}>
                {answeredCount} of {questions.length} answered
              </span>
              <span className="font-semibold text-[#9B80F9]">
                {Math.round((answeredCount / questions.length) * 100)}%
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800">
              <div
                className="h-full rounded-full bg-[#9B80F9] transition-all duration-300"
                style={{ width: `${(answeredCount / questions.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-900 dark:bg-red-950/30">
            {error}
          </div>
        )}

        {questions.length === 0 ? (
          <div
            className="rounded-2xl border p-8 text-center text-gray-500"
            style={{
              backgroundColor: dark ? "#1f2937" : "#ffffff",
              borderColor: dark ? "#374151" : "#e5e7eb",
            }}
          >
            No assessment questions are currently available.
          </div>
        ) : (
          <div className="space-y-5">
            {questions.map((question, index) => {
              const questionId = question.documentId || question.id;
              const selectedOption = answers[questionId];
              const options = ["A", "B", "C", "D"]
                .map((key) => ({
                  key,
                  value: question[`Option${key}`],
                }))
                .filter((option) => option.value);

              return (
                <section
                  key={questionId}
                  className="rounded-2xl border p-5 shadow-sm sm:p-6"
                  style={{
                    backgroundColor: dark ? "#1f2937" : "#ffffff",
                    borderColor: dark ? "#374151" : "#e5e7eb",
                  }}
                >
                  <div className="mb-4 flex gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#9B80F9] text-sm font-bold text-white">
                      {index + 1}
                    </span>
                    <h2 className="pt-1 text-base font-semibold leading-6 sm:text-lg" style={{ color: textColor }}>
                      {question.Question}
                    </h2>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {options.map((option) => {
                      const isSelected = selectedOption === option.key;

                      return (
                        <button
                          key={option.key}
                          type="button"
                          onClick={() => selectAnswer(question, option.key)}
                          className="flex items-start gap-3 rounded-xl border p-4 text-left transition-all"
                          style={{
                            borderColor: isSelected
                              ? "#9B80F9"
                              : dark
                                ? "#4b5563"
                                : "#e5e7eb",
                            backgroundColor: isSelected
                              ? dark
                                ? "rgba(155, 128, 249, 0.18)"
                                : "#F4F1FF"
                              : dark
                                ? "#111827"
                                : "#ffffff",
                          }}
                        >
                          <span
                            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold"
                            style={{
                              borderColor: isSelected ? "#9B80F9" : "#9ca3af",
                              backgroundColor: isSelected ? "#9B80F9" : "transparent",
                              color: isSelected ? "#ffffff" : textColor,
                            }}
                          >
                            {option.key}
                          </span>
                          <span className="text-sm leading-6" style={{ color: textColor }}>
                            {option.value}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting || answeredCount !== questions.length}
                className="min-w-44 rounded-xl bg-[#9B80F9] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-500/20 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {submitting ? "Submitting..." : "Submit Assessment"}
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
