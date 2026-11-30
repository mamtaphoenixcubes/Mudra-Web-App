"use client";

import { useEffect, useState } from "react";
import WorksHero from "../../components/WhatareMudras/WorksHero";
import MudrasExpress from "../../components/WhatareMudras/MudrasExpress";
import WhyMudrasMatter from "../../components/WhatareMudras/WhyMudrasMatter";
import BridgeBalance from "../../components/WhatareMudras/BridgeBalance";
import { mudraService } from "../../services/apiService";
import { useAuthStore } from "../../store/useAuthStore";

export default function WhatareMudras() {
  const { user } = useAuthStore();
  const [mudraDetails, setMudraDetails] = useState([]);

  useEffect(() => {
    let isMounted = true;

    async function fetchMudraDetails() {
      const profileDocumentId =
        user?.id || user?.profileDocId || user?.documentId || "";

      try {
        const response = await mudraService.getAllMudras(profileDocumentId);
        let details = [];

        if (Array.isArray(response)) {
          details = response;
        } else if (Array.isArray(response?.data)) {
          details = response.data;
        } else if (Array.isArray(response?.data?.data)) {
          details = response.data.data;
        }

        if (isMounted) setMudraDetails(details);
      } catch (error) {
        console.warn("Error fetching mudra details:", error);
        if (isMounted) setMudraDetails([]);
      }
    }

    fetchMudraDetails();

    return () => {
      isMounted = false;
    };
  }, [user?.id, user?.profileDocId, user?.documentId]);

  return (
    <main className="w-full bg-white text-gray-900 min-h-screen">
      <WorksHero />
      <hr className="w-full border-t border-gray-200" />
      <MudrasExpress mudraDetails={mudraDetails} />
      <hr className="w-full border-t border-gray-200" />
      <WhyMudrasMatter />
      <hr className="w-full border-t border-gray-200" />
      <BridgeBalance />
    </main>
  );
}