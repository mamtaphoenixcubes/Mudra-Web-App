"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { meditationService } from "../../../services/apiService";
import { useAuthStore } from "../../../store/useAuthStore";
import HowToPracticeMeditation from "./HowToPracticeMeditation";
import MeditationInfoCard from "./MeditationInfoCard";
import MeditationSessionBenefits from "./MeditationSessionBenefits";
import MeditationSessionHero from "./MeditationSessionHero";
import PracticeInfoGridMeditation from "./PracticeInfoGridMeditation";
import RelatedMeditation from "./RelatedMeditation";

export default function MeditationPlaySessionInner() {
    const searchParams = useSearchParams();
    const { user } = useAuthStore();
    const [meditation, setMeditation] = useState(null);
    const [likeOverride, setLikeOverride] = useState(null);

    const meditationId = searchParams.get("id");
    const duration = searchParams.get("duration");
    const profileDocId =
        user?.profileDocumentId ||
        user?.profileDocId ||
        (typeof user?.id === "string" && user.id.length > 5 ? user.id : null) ||
        "nh0p1vtynpr7mge2orest5mt";

    const meditationData = meditation?.data ?? meditation;
    const activityData =
        meditationData?.userMeditationActivities ?? meditationData?.userActivity;
    const activities = Array.isArray(activityData)
        ? activityData
        : activityData
          ? [activityData]
          : [];
    
    const authIds = [user?.id, user?.documentId, user?.FirebaseUid, user?.firebaseUid]
        .filter((value) => value !== null && value !== undefined)
        .map(String);
    const userActivity = activities.find((activity) => {
        const activityUser = activity?.user;
        const activityUserIds = [
            activityUser?.id,
            activityUser?.documentId,
            activityUser?.FirebaseUid,
            activityUser?.firebaseUid,
        ]
            .filter((value) => value !== null && value !== undefined)
            .map(String);

        return authIds.some((authId) => activityUserIds.includes(authId));
    });
    const likeKey = `${meditationData?.documentId ?? meditationId}:${authIds.join(":")}`;
    const isLiked =
        likeOverride?.key === likeKey
            ? likeOverride.value
            : Boolean(userActivity?.isLiked);

    useEffect(() => {
        if (!meditationId) return;

        const fetchMeditationById = async () => {
            try {
                const response = await meditationService.getMeditationById(
                    meditationId,
                    profileDocId
                );
                const payload = response?.data?.data || response?.data || response || null;

                console.log("meditationService.getMeditationById", payload);
                setMeditation(payload);
            } catch (error) {
                console.error("Failed to fetch meditation by id:", error);
                setMeditation(null);
            }
        };

        fetchMeditationById();
    }, [meditationId, profileDocId]);

    const handleLike = async () => {
        const documentId = meditationData?.documentId || meditationData?.id || meditationId;
        if (!documentId) return;

        const nextState = !isLiked;
        setLikeOverride({ key: likeKey, value: nextState });

        try {
            const response = await meditationService.likeMeditation(documentId, profileDocId);
            const responseData = response?.data || response;
            const serverIsLiked =
                responseData?.isLiked ??
                responseData?.IsLiked ??
                responseData?.isliked;

            if (typeof serverIsLiked === "boolean") {
                setLikeOverride({ key: likeKey, value: serverIsLiked });
            }
        } catch (error) {
            console.error("Failed to toggle meditation like:", error);
            setLikeOverride({ key: likeKey, value: !nextState });
        }
    };

    const resolvedDuration =
        duration ? Number(duration) : meditation?.duration || null;

    return (
        <main className="w-full bg-white">
            <MeditationSessionHero
                meditation={meditation}
                duration={resolvedDuration}
                onLikeClick={handleLike}
                isLiked={isLiked}
            />

            <hr className="w-full border-t border-gray-200" />

            <MeditationInfoCard
                meditation={meditation}
                duration={resolvedDuration}
            />

            <HowToPracticeMeditation
                meditation={meditation}
                duration={resolvedDuration}
            />

            <MeditationSessionBenefits
                meditation={meditation}
                duration={resolvedDuration}
            />

            <PracticeInfoGridMeditation
                meditation={meditation}
                duration={resolvedDuration}
            />

            <RelatedMeditation
                meditation={meditation}
                duration={resolvedDuration}
            />
        </main>
    );
}