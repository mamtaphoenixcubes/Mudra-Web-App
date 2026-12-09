"use client";

import { useEffect, useState } from "react";
import SavedFavouritesScreen from "../../components/Savedfavourites/Savedfavouritesscreen";

import {
  mudraService,
  yogaNidraService,
  meditationService,
  pranayamService,
  asanaService,
  profileService,
} from "../../services/apiService";

import useAuthStore from "../../store/useAuthStore";

// Read liked groups from the liked-saved-library response
const getLikedLibrary = (response) => {
  let value = response;

  for (let depth = 0; depth < 6 && value; depth += 1) {
    const liked = value?.liked;
    const dataLiked = value?.data?.liked;

    if (liked && typeof liked === "object") return liked;
    if (dataLiked && typeof dataLiked === "object") return dataLiked;

    if (value?.data) {
      value = value.data;
      continue;
    }

    break;
  }

  return {};
};

export default function Savedfavourites() {
  const { user } = useAuthStore();

  const profileDocumentId =
    user?.documentId || user?.id;

  const [savedContent, setSavedContent] = useState({
    mudras: [],
    nidras: [],
    meditations: [],
    pranayamas: [],
    asanas: [],
  });

  useEffect(() => {
    if (!profileDocumentId) {
      setSavedContent({
        mudras: [],
        nidras: [],
        meditations: [],
        pranayamas: [],
        asanas: [],
      });
      return;
    }

    let cancelled = false;

    const fetchLikedLibrary = async () => {
      try {
        const libraryResponse = await profileService.getLikedSavedLibrary(profileDocumentId);
        const liked = getLikedLibrary(libraryResponse);

        if (!cancelled) {
          setSavedContent({
            mudras: Array.isArray(liked.mudras) ? liked.mudras : [],
            nidras: Array.isArray(liked.nidras) ? liked.nidras : [],
            meditations: Array.isArray(liked.meditations) ? liked.meditations : [],
            pranayamas: Array.isArray(liked.pranayams) ? liked.pranayams : [],
            asanas: Array.isArray(liked.asanas) ? liked.asanas : [],
          });
        }

      } catch (error) {
        if (!cancelled) {
          setSavedContent({
            mudras: [],
            nidras: [],
            meditations: [],
            pranayamas: [],
            asanas: [],
          });
        }
        console.error("Liked & Saved Library API Error:", error.response?.data || error.message);
      }
    };

    fetchLikedLibrary();

    return () => {
      cancelled = true;
    };
  }, [profileDocumentId]);

  const removeLikedItem = async (category, itemId) => {
    if (!profileDocumentId || !itemId) return;

    try {
      if (category === "mudras") await mudraService.likeMudra(itemId, profileDocumentId);
      if (category === "nidras") await yogaNidraService.likeYogaNidra(itemId, profileDocumentId);
      if (category === "meditations") await meditationService.likeMeditation(itemId, profileDocumentId);
      if (category === "pranayamas") await pranayamService.likePranayam(itemId, profileDocumentId);
      if (category === "asanas") await asanaService.likeAsana(itemId, profileDocumentId);
    } catch (error) {
      console.error(`Failed to unlike ${category}:`, error.response?.data || error.message);
    }
  };

  return (
    <main>
      <SavedFavouritesScreen
        mudra={savedContent.mudras}
        nidra={savedContent.nidras}
        meditation={savedContent.meditations}
        pranayama={savedContent.pranayamas}
        asana={savedContent.asanas}
        onRemoveLiked={removeLikedItem}
      />
    </main>
  );
}