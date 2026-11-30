"use client";

import { useEffect, useState } from "react";
import SavedFavouritesScreen from "../../components/Savedfavourites/Savedfavouritesscreen";
import {
  mudraService,
  yogaNidraService,
  meditationService,
  pranayamService,
  asanaService,
} from "../../services/apiService";
import useAuthStore from "../../store/useAuthStore";

const unwrapList = (response) => {
  let value = response;

  for (let depth = 0; depth < 6 && value; depth += 1) {
    if (Array.isArray(value)) return value;

    if (Array.isArray(value?.data)) return value.data;

    if (Array.isArray(value?.data?.data)) return value.data.data;

    if (value?.data) {
      value = value.data;
      continue;
    }

    break;
  }

  return [];
};

const isRecordSaved = (record, activityKeys = [], profileDocumentId) => {
  // Direct saved/liked status
  if (
    record?.isSaved === true ||
    record?.IsSaved === true ||
    record?.isLiked === true ||
    record?.IsLiked === true
  ) {
    return true;
  }

  for (const key of activityKeys) {
    const activity = record?.[key];

    const activities = Array.isArray(activity)
      ? activity
      : activity
        ? [activity]
        : [];

    const isUserActivity = activities.some((item) => {
      const activityUserId =
        item?.user?.documentId || item?.user?.id;

      const belongsToProfile =
        !profileDocumentId ||
        !activityUserId ||
        String(activityUserId) === String(profileDocumentId);

      const isSaved =
        item?.isSaved === true || item?.IsSaved === true;

      const isLiked =
        item?.isLiked === true || item?.IsLiked === true;

      return belongsToProfile && (isSaved || isLiked);
    });

    if (isUserActivity) return true;
  }

  return false;
};

export default function Savedfavourites() {
  const { user } = useAuthStore();
  const profileDocumentId = user?.documentId || user?.id;

  const [savedContent, setSavedContent] = useState({
    mudras: [],
    nidras: [],
    meditations: [],
    pranayamas: [],
    asanas: [],
  });

  useEffect(() => {
    if (!profileDocumentId) {
      setSavedContent({ mudras: [], nidras: [], meditations: [], pranayamas: [], asanas: [] });
      return;
    }

    const fetchSavedContent = async () => {
      const requests = await Promise.allSettled([
        mudraService.getAllMudras(profileDocumentId),
        yogaNidraService.getAllYogaNidras(profileDocumentId),
        meditationService.getAllMeditations(profileDocumentId),
        pranayamService.getAllPranayams(profileDocumentId),
        asanaService.getAllAsanas(profileDocumentId),
      ]);

      const [mudrasRes, nidrasRes, meditationsRes, pranayamasRes, asanasRes] = requests;

      const getSaved = (result, activityKeys) => {
        if (result.status !== "fulfilled") return [];
        return unwrapList(result.value).filter((item) => isRecordSaved(item, activityKeys));
      };
setSavedContent({
  mudras: getSaved(mudrasRes, ["userMudraActivities"]),

  nidras: getSaved(nidrasRes, [
    "user_yoga_nidra_activities",
    "userYogaNidraActivities",
  ]),

  meditations: getSaved(meditationsRes, [
    "userMeditationActivities",
  ]),

  pranayamas: getSaved(pranayamasRes, [
    "userPranayamActivities",
  ]),

  asanas: getSaved(asanasRes, [
    "userAsanaActivities",
  ]),
});
    };

    fetchSavedContent();
  }, [profileDocumentId]);

  return (
    <main>
      <SavedFavouritesScreen
        mudra={savedContent.mudras}
        nidra={savedContent.nidras}
        meditation={savedContent.meditations}
        pranayama={savedContent.pranayamas}
        asana={savedContent.asanas}
      />
    </main>
  );
}
