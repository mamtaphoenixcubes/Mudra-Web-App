import axios from "axios";

const getApiBaseUrl = () => {
  if (typeof window !== "undefined") {
    const hostname = window.location.hostname;
    if (hostname && hostname !== "localhost" && hostname !== "127.0.0.1") {
      return `http://${hostname}:5000/api/v1/web`;
    }
  }
  return "http://192.168.1.14:5000/api/v1/web";
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || getApiBaseUrl();
const MOBILE_API_BASE_URL = API_BASE_URL.replace("/web", "/mobile");

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor: Attach access token to headers
api.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined" && !config.url?.includes("/auth/login")) {
      const token = localStorage.getItem("token") || sessionStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: Handle auth errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    // If unauthorized (e.g. token expired), we can trigger logout.
    // Exclude /auth/login to allow validation errors to pass to the store handler cleanly.
    if (error.response && error.response.status === 401 && !error.config?.url?.includes("/auth/login")) {
      if (typeof window !== "undefined") {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
        
        sessionStorage.removeItem("isLoggedIn");
        sessionStorage.removeItem("user");
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("refreshToken");

        window.dispatchEvent(new Event("storage"));
      }
    }
    return Promise.reject(error);
  }
);
export const combinedBenefitService = {
  getCombinedBenefits: async () => {
    const response = await api.get("/combined-benefits");
    return response.data;
  },
};
export const mudraService = {
  getTypeOfMudras: async () => {
    const response = await api.get("/type-of-mudras");
    return response.data;
  },

  getCategories: async () => {
    const response = await api.get("/categories");
    return response.data;
  },

  getBenefits: async () => {
    const response = await api.get("/benefits");
    return response.data;
  },

  getYogaNidrasBenefits: async () => {
    const response = await api.get("/yoga-nidras-benefits");
    return response.data;
  },
  
getAllMudras: async (authId, element = null, params = {}) => {
  const queryParams = {
    ...(element ? { element } : {}),
    ...params,
  };

  const config = { params: queryParams };

  try {
    
      const response = await api.get(`/webmudras?profileDocumentId=${authId}`, config);
      return response.data;
  
  } catch (error) {
    console.warn("Direct fetch failed. Trying alternative Mudra APIs...");
    throw error;
  }
},

  getMudraDetail: async (id) => {
    const isNumeric = /^\d+$/.test(id);
    let rawPayload = null;
    if (!isNumeric) {
      try {
        const response = await api.get(`/webmudras/${id}`);
        rawPayload = response.data;
      } catch (err) {
        console.warn(`Direct fetch for documentId "${id}" failed. Trying list search...`);
      }
    }
    
    if (!rawPayload) {
      // Fallback: Fetch all mudras to resolve the document ID
      const listResponse = await api.get("/webmudras");
      let rawList = [];
      if (listResponse.data && Array.isArray(listResponse.data)) {
        rawList = listResponse.data;
      } else if (listResponse.data && listResponse.data.success && Array.isArray(listResponse.data.data)) {
        rawList = listResponse.data.data;
      } else if (listResponse.data && listResponse.data.success && listResponse.data.data && Array.isArray(listResponse.data.data.data)) {
        rawList = listResponse.data.data.data;
      }

      const matchedItem = rawList.find(item => String(item.id) === String(id) || item.documentId === id);
      if (matchedItem && (matchedItem.documentId || matchedItem.id)) {
        const targetId = matchedItem.documentId || matchedItem.id;
        const detailResponse = await api.get(`/webmudras/${targetId}`);
        rawPayload = detailResponse.data;
      }
    }

    if (rawPayload) {
      // Dynamically unwrap nested data structures (e.g. { success: true, data: { success: true, data: { ... } } })
      let target = rawPayload;
      while (target && target.data) {
        if (target.id || target.name || target.documentId) {
          break;
        }
        target = target.data;
      }
      return { success: true, data: target };
    }
    
    throw new Error(`Mudra with ID or documentId "${id}" not found.`);
  },

  incrementMudraView: async (documentId, profileDocumentId) => {
    const response = await api.post(`/mudras/${documentId}/view`, { profileDocumentId });
    return response.data;
  },

  likeMudra: async (documentId, profileDocumentId) => {
    const response = await api.post(`/mudras/${documentId}/like`, { profileDocumentId });
    return response.data;
  },

  saveMudraProgress: async (documentId, profileDocumentId, remainingDuration, sessionDuration) => {
    const response = await api.post(`/mudras/${documentId}/progress`, {
      profileDocumentId,
      remainingDuration,
      sessionDuration
    });
    return response.data;
  },

  completeMudra: async (documentId, profileDocumentId, completedDuration) => {
    const response = await api.post(`/mudras/${documentId}/complete`, {
      profileDocumentId,
      completedDuration
    });
    return response.data;
  },

  incrementMudraShare: async (documentId, profileDocumentId) => {
    const response = await api.post(`/webmudras/${documentId}/sharecount`, { profileDocumentId });
    return response.data;
  },

  incrementMudraDownload: async (documentId, profileDocumentId) => {
    const response = await api.post(`/webmudras/${documentId}/downloadcount`, { profileDocumentId });
    return response.data;
  },

  saveMudraMediaProgress: async (payload) => {
    try {
      const response = await api.post(`/yoga-mudra-activity/media-progress`, payload);
      return response.data;
    } catch (err) {
      const targetId = payload.mudraDocumentId || payload.mediaDocumentId;
      if (targetId) {
        return await mudraService.saveMudraProgress(
          targetId,
          payload.profileDocumentId,
          payload.remainingDuration,
          payload.sessionDuration
        );
      }
      throw err;
    }
  },

  completeMudraMedia: async (payload) => {
    try {
      const response = await api.post(`/yoga-mudra-activity/media-complete`, payload);
      return response.data;
    } catch (err) {
      const targetId = payload.mudraDocumentId || payload.mediaDocumentId;
      if (targetId) {
        return await mudraService.completeMudra(
          targetId,
          payload.profileDocumentId,
          payload.completedDuration || payload.sessionDuration || 0
        );
      }
      throw err;
    }
  },
};

export const asanaService = {
 getAllAsanas: async (authId, params = {}) => {
  const config = {
    params: {
      ...params,
    },
  };

  try {

      const response = await api.get(
        `${MOBILE_API_BASE_URL}/asanas?profileDocumentId=${authId}`,
        config
      );

      return response.data;
  
  } catch (error) {
    console.warn("Direct Asana fetch failed. Trying fallback...");

    const response = await api.get(`${MOBILE_API_BASE_URL}/asanas`, config);
    return response.data;
  }
},
  getAsanaById: async (id, profileDocumentId) => {
    const params = profileDocumentId ? { profileDocumentId } : {};
    const response = await api.get(`${API_BASE_URL}/asanas/${id}`, { params });
    return response.data;
  },
  likeAsana: async (id, profileDocumentId) => {
    const response = await api.post(`${API_BASE_URL}/asanas/${id}/like`, { profileDocumentId });
    return response.data;
  },
  saveAsana: async (id, profileDocumentId) => {
    const response = await api.post(`${MOBILE_API_BASE_URL}/asanas/${id}/save`, { profileDocumentId });
    return response.data;
  },
  viewAsana: async (id, profileDocumentId) => {
    const response = await api.post(`${MOBILE_API_BASE_URL}/asanas/${id}/view`, { profileDocumentId });
    return response.data;
  },
  downloadAsana: async (id, profileDocumentId) => {
    const response = await api.post(`${MOBILE_API_BASE_URL}/asanas/${id}/download`, { profileDocumentId });
    return response.data;
  },
  shareAsana: async (id, profileDocumentId) => {
    const response = await api.post(`${MOBILE_API_BASE_URL}/asanas/${id}/share`, { profileDocumentId });
    return response.data;
  },
  saveAsanaProgress: async (id, profileDocumentId, remainingDuration, sessionDuration, payment = null) => {
    const payload = {
      profileDocumentId,
      remainingDuration,
      sessionDuration,
    };

    if (payment !== null && payment !== undefined) {
      payload.payment = Number(payment);
    }

    const response = await api.post(`${API_BASE_URL}/asanas/${id}/progress`, payload);
    return response.data;
  },
  completeAsana: async (id, profileDocumentId, sessionDuration) => {
    const payload = {
      profileDocumentId,
      sessionDuration,
    };
    const response = await api.post(`${API_BASE_URL}/asanas/${id}/complete`, payload);
    return response.data;
  },

  saveAsanaMediaProgress: async (payload) => {
    try {
      const response = await api.post(`${MOBILE_API_BASE_URL}/user-asana-activities/media-progress`, payload);
      return response.data;
    } catch (err) {
      const targetId = payload.asanaDocumentId || payload.mediaDocumentId;
      if (targetId) {
        return await asanaService.saveAsanaProgress(
          targetId,
          payload.profileDocumentId,
          payload.remainingDuration,
          payload.sessionDuration,
          payload.payment
        );
      }
      throw err;
    }
  },

  completeAsanaMedia: async (payload) => {
    try {
      const response = await api.post(`${MOBILE_API_BASE_URL}/user-asana-activities/media-complete`, payload);
      return response.data;
    } catch (err) {
      const targetId = payload.asanaDocumentId || payload.mediaDocumentId;
      if (targetId) {
        return await asanaService.completeAsana(
          targetId,
          payload.profileDocumentId,
          payload.completedDuration || payload.sessionDuration || 0
        );
      }
      throw err;
    }
  },
};
export const meditationService = {
  // Get all meditations
getAllMeditations: async (authId, params = {}) => {
  const config = {
    params: {
      ...params,
    },
  };

  try {

      const response = await api.get(
        `/meditations?profileDocumentId=${authId}`,
        config
      );

      return response.data;
  
  } catch (error) {
    console.warn("Direct Meditation fetch failed. Trying fallback...");

    const response = await api.get("/meditations", config);
    return response.data;
  }
},

  // Get meditation details by ID
  getMeditationById: async (id, profileDocumentId) => {
    const params = profileDocumentId ? { profileDocumentId } : {};
    const response = await api.get(`/meditations/${id}`, { params });
    return response.data;
  },

  // Like meditation
  likeMeditation: async (id, profileDocumentId) => {
    const response = await api.post(`/meditations/${id}/like`, {
      profileDocumentId,
    });
    return response.data;
  },

  // Save meditation
  saveMeditation: async (id, profileDocumentId) => {
    const response = await api.post(`/meditations/${id}/save`, {
      profileDocumentId,
    });
    return response.data;
  },

  // Track meditation view
  viewMeditation: async (id, profileDocumentId) => {
    const response = await api.post(`/meditations/${id}/view`, {
      profileDocumentId,
    });
    return response.data;
  },

  // Track meditation download
  downloadMeditation: async (id, profileDocumentId) => {
    const response = await api.post(`/meditations/${id}/download`, {
      profileDocumentId,
    });
    return response.data;
  },

  // Track meditation share
  shareMeditation: async (id, profileDocumentId) => {
    const response = await api.post(`/meditations/${id}/share`, {
      profileDocumentId,
    });
    return response.data;
  },

  // Save meditation progress
  saveMeditationProgress: async (
    id,
    profileDocumentId,
    remainingDuration,
    sessionDuration
  ) => {
    try {
      const response = await api.post(`${MOBILE_API_BASE_URL}/meditations/${id}/progress`, {
        profileDocumentId,
        remainingDuration,
        sessionDuration,
      });
      return response.data;
    } catch (err) {
      const response = await api.post(`/meditations/${id}/progress`, {
        profileDocumentId,
        remainingDuration,
        sessionDuration,
      });
      return response.data;
    }
  },

  // Complete meditation session
  completeMeditation: async (
    id,
    profileDocumentId,
    sessionDuration,
    completedDuration = null
  ) => {
    const payload = {
      profileDocumentId,
      ...(completedDuration !== null && completedDuration !== undefined
        ? { completedDuration }
        : { sessionDuration }),
    };

    try {
      const response = await api.post(`${MOBILE_API_BASE_URL}/meditations/${id}/complete`, payload);
      return response.data;
    } catch (err) {
      const response = await api.post(`/meditations/${id}/complete`, payload);
      return response.data;
    }
  },

  saveMeditationMediaProgress: async (payload) => {
    try {
      const response = await api.post(`${MOBILE_API_BASE_URL}/user-meditation-activities/media-progress`, payload);
      return response.data;
    } catch (err) {
      const targetId = payload.meditationDocumentId || payload.mediaDocumentId || payload.pranayamDocumentId || payload.documentId;
      if (targetId) {
        return await meditationService.saveMeditationProgress(
          targetId,
          payload.profileDocumentId,
          payload.remainingDuration,
          payload.sessionDuration
        );
      }
      throw err;
    }
  },

  completeMeditationMedia: async (payload) => {
    try {
      const response = await api.post(`${MOBILE_API_BASE_URL}/user-meditation-activities/media-complete`, payload);
      return response.data;
    } catch (err) {
      const targetId = payload.meditationDocumentId || payload.mediaDocumentId || payload.pranayamDocumentId || payload.documentId;
      if (targetId) {
        return await meditationService.completeMeditation(
          targetId,
          payload.profileDocumentId,
          payload.sessionDuration,
          payload.completedDuration
        );
      }
      throw err;
    }
  },
};

export const pranayamService = {
 getAllPranayams: async (authId, params = {}) => {
  const config = {
    params: {
      ...params,
    },
  };
      console.log(`Fetching Pranayams for authId: ${authId}`);

  try {
      const response = await api.get(
        `${MOBILE_API_BASE_URL}/pranayams?profileDocumentId=${authId}`,
        config
      );

      return response.data;
  
  } catch (error) {
    console.warn("Direct Pranayama fetch failed. Trying fallback...");

    const response = await api.get(
      `${MOBILE_API_BASE_URL}/pranayams`,
      config
    );

    return response.data;
  }
},

  getPranayamById: async (id, profileDocumentId) => {
    const params = profileDocumentId ? { profileDocumentId } : {};
    const response = await api.get(
      `${MOBILE_API_BASE_URL}/pranayams/${id}`,
      { params }
    );
    return response.data;
  },

  likePranayam: async (id, profileDocumentId) => {
    const response = await api.post(
      `${MOBILE_API_BASE_URL}/pranayams/${id}/like`,
      { profileDocumentId }
    );
    return response.data;
  },

  savePranayam: async (id, profileDocumentId) => {
    const response = await api.post(
      `${MOBILE_API_BASE_URL}/pranayams/${id}/save`,
      { profileDocumentId }
    );
    return response.data;
  },

  viewPranayam: async (id, profileDocumentId) => {
    const response = await api.post(
      `${MOBILE_API_BASE_URL}/pranayams/${id}/view`,
      { profileDocumentId }
    );
    return response.data;
  },

  downloadPranayam: async (id, profileDocumentId) => {
    const response = await api.post(
      `${MOBILE_API_BASE_URL}/pranayams/${id}/download`,
      { profileDocumentId }
    );
    return response.data;
  },

  sharePranayam: async (id, profileDocumentId) => {
    const response = await api.post(
      `${MOBILE_API_BASE_URL}/pranayams/${id}/share`,
      { profileDocumentId }
    );
    return response.data;
  },

  // Overall Pranayam progress
  savePranayamProgress: async (
    id,
    profileDocumentId,
    remainingDuration,
    sessionDuration
  ) => {
    const response = await api.post(
      `${MOBILE_API_BASE_URL}/pranayams/${id}/progress`,
      {
        profileDocumentId,
        remainingDuration,
        sessionDuration,
      }
    );

    return response.data;
  },

  // Overall Pranayam completion
  completePranayam: async (
    id,
    profileDocumentId,
    sessionDuration,
    completedDuration = sessionDuration
  ) => {
    const response = await api.post(
      `${MOBILE_API_BASE_URL}/pranayams/${id}/complete`,
      {
        profileDocumentId,
        completedDuration,
        sessionDuration,
      }
    );

    return response.data;
  },

  // Individual media progress: audio/video single or playlist item
  savePranayamMediaProgress: async (payload) => {
    const response = await api.post(
      `${MOBILE_API_BASE_URL}/user-pranayam-activities/media-progress`,
      payload
    );

    return response.data;
  },

  // Individual media completion
  completePranayamMedia: async (payload) => {
    const response = await api.post(
      `${MOBILE_API_BASE_URL}/user-pranayam-activities/media-complete`,
      payload
    );

    return response.data;
  },
};


export const yogaNidraService = {
  getAllYogaNidras: async (authId, params = {}) => {
  const config = {
    params: {
      ...params,
    },
  };

  try {
      const response = await api.get(
        `/yoga-nidras?profileDocumentId=${authId}`,
        config
      );

      return response.data;
  
  } catch (error) {
    console.warn("Direct Yoga Nidra fetch failed. Trying fallback...");

    const response = await api.get("/yoga-nidras", config);
    return response.data;
  }
},
  getYogaNidraById: async (id, profileDocumentId) => {
    const params = profileDocumentId ? { profileDocumentId } : {};
    const response = await api.get(`/yoga-nidras/${id}`, { params });
    return response.data;
  },
  getYogaNidraFilters: async () => {
    const response = await api.get("/filter/nidra");
    return response.data;
  },
  likeYogaNidra: async (id, profileDocumentId) => {
    const response = await api.post(`/yoga-nidras/${id}/like`, { profileDocumentId });
    return response.data;
  },
  saveYogaNidra: async (id, profileDocumentId) => {
    const mobileUrl = `${API_BASE_URL.replace("/web", "/mobile")}/yoga-nidras/${id}/save`;
    const response = await api.post(mobileUrl, { profileDocumentId });
    return response.data;
  },
  viewYogaNidra: async (id, profileDocumentId) => {
    const mobileUrl = `${API_BASE_URL.replace("/web", "/mobile")}/yoga-nidras/${id}/view`;
    const response = await api.post(mobileUrl, { profileDocumentId });
    return response.data;
  },
  downloadYogaNidra: async (id, profileDocumentId) => {
    const mobileUrl = `${API_BASE_URL.replace("/web", "/mobile")}/yoga-nidras/${id}/download`;
    const response = await api.post(mobileUrl, { profileDocumentId });
    return response.data;
  },
  shareYogaNidra: async (id, profileDocumentId) => {
    const mobileUrl = `${API_BASE_URL.replace("/web", "/mobile")}/yoga-nidras/${id}/share`;
    const response = await api.post(mobileUrl, { profileDocumentId });
    return response.data;
  },
  saveYogaNidraProgress: async (id, profileDocumentId, remainingDuration, sessionDuration) => {
    const response = await api.post(`/yoga-nidras/${id}/progress`, {
      profileDocumentId,
      remainingDuration,
      sessionDuration,
    });
    return response.data;
  },
  completeYogaNidra: async (id, profileDocumentId, sessionDuration) => {
    const response = await api.post(`/yoga-nidras/${id}/complete`, {
      profileDocumentId,
      sessionDuration,
    });
    return response.data;
  },
  saveMediaProgress: async (payload) => {
    try {
      const response = await api.post(`/yoga-nidras/media-progress`, payload);
      return response.data;
    } catch (err) {
      const targetId = payload.nidraDocumentId || payload.mudraDocumentId || payload.mediaDocumentId;
      if (targetId) {
        return await yogaNidraService.saveYogaNidraProgress(
          targetId,
          payload.profileDocumentId,
          payload.remainingDuration,
          payload.sessionDuration
        );
      }
      throw err;
    }
  },
  completeMedia: async (payload) => {
    try {
      const response = await api.post(`/yoga-nidras/media-complete`, payload);
      return response.data;
    } catch (err) {
      const targetId = payload.nidraDocumentId || payload.mudraDocumentId || payload.mediaDocumentId;
      if (targetId) {
        return await yogaNidraService.completeYogaNidra(
          targetId,
          payload.profileDocumentId,
          payload.completedDuration || payload.sessionDuration || 0
        );
      }
      throw err;
    }
  },
};

export const authService = {
  login: async (email, password) => {
    const response = await api.post("/auth/login", { email, password });
    return response.data;
  },
  signup: async (userData) => {
    const response = await api.post("/users/create", userData);
    return response.data;
  },
};

export const blogService = {
  getAllBlogs: async (params = {}) => {
    const response = await api.get("/blogs", { params });
    return response.data;
  },
  getBlogById: async (id) => {
    const response = await api.get(`/blogs/${id}`);
    return response.data;
  },
  getBlogFilters: async () => {
    const response = await api.get("/filter/blog");
    return response.data;
  },
};

export const needsService = {
  getNeedsCategories: async () => {
    const response = await api.get("/categories/needs");
    return response.data;
  },
  getNeedDetails: async (documentId) => {
    const response = await api.get(`/categories/needs/${documentId}`);
    return response.data;
  },
  getNeedDetailsTemplate: async (documentId) => {
    const response = await api.get(`/categories/needs/${documentId}/details`);
    return response.data;
  },
};

export const elementsService = {
  getElements: async () => {
    const response = await api.get(`/five-elements`);
    return response.data;
  },

  getElementDetails: async (documentId) => {
    const response = await api.get(`/five-elements/${documentId}`);
    return response.data;
  },
};

export const contactService = {
  submitMessage: async (formData) => {
    const response = await api.post("/contact-us", formData);
    return response.data;
  },
};

export const newsletterService = {
  subscribe: async (email) => {
    const response = await api.post("/newsletter", { email });
    return response.data;
  },
};

export const playlistService = {
  // ─── Audio Playlist APIs ──────────────────────────────────────────────────
  createAudioPlaylist: async (profileDocumentId, title, contentTypeOfAudio = "mudra") => {
    const response = await api.post("/audio-playlists", {
      profileDocumentId,
      title,
      contentTypeOfAudio,
    });
    return response.data;
  },

  addAudiosToPlaylist: async (playlistDocumentId, audioDocumentIds) => {
    const response = await api.put(`/audio-playlists/${playlistDocumentId}/audios`, {
      audioDocumentIds,
    });
    return response.data;
  },

  removeAudiosFromPlaylist: async (playlistDocumentId, audioDocumentIds) => {
    const response = await api.put(`/audio-playlists/${playlistDocumentId}/remove-audios`, {
      audioDocumentIds,
    });
    return response.data;
  },

  deleteAudioPlaylist: async (playlistDocumentId) => {
    const response = await api.delete(`/audio-playlists/delete/${playlistDocumentId}`);
    return response.data;
  },

  getUserAudioPlaylists: async (profileDocumentId) => {
    const response = await api.get(`/audio-playlists/profile/${profileDocumentId}`);
    return response.data;
  },

  getAllAudioPlaylists: async () => {
    const response = await api.get("/audio-playlists");
    return response.data;
  },

  // ─── Video Playlist APIs ──────────────────────────────────────────────────
  createVideoPlaylist: async (profileDocumentId, title, contentTypeOfAudio = "mudra") => {
    const response = await api.post("/video-playlists/create", {
      profileDocumentId,
      title,
      contentTypeOfAudio,
    });
    return response.data;
  },

  addVideosToPlaylist: async (playlistDocumentId, videoDocumentIds) => {
    const response = await api.put(`/video-playlists/${playlistDocumentId}/videos`, {
      videoDocumentIds,
    });
    return response.data;
  },

  removeVideosFromPlaylist: async (playlistDocumentId, videoDocumentIds) => {
    const response = await api.put(`/video-playlists/${playlistDocumentId}/remove-videos`, {
      videoDocumentIds,
    });
    return response.data;
  },

  deleteVideoPlaylist: async (playlistDocumentId) => {
    const response = await api.delete(`/video-playlists/delete/${playlistDocumentId}`);
    return response.data;
  },

  getUserVideoPlaylists: async (profileDocumentId) => {
    const response = await api.get(`/video-playlists/profile/${profileDocumentId}`);
    return response.data;
  },

  getAllVideoPlaylists: async () => {
    const response = await api.get("/video-playlists");
    return response.data;
  },
};



export const progressInsightService = {
  // 1. Get overall progress overview
  getOverview: async (profileDocumentId) => {
    const response = await api.get(
      `${MOBILE_API_BASE_URL}/progress-insight/overview`,
      {
        params: { profileDocumentId },
      }
    );
    return response.data;
  },

  // 2. Create / Update user goal
  createUserGoal: async (payload) => {
    const response = await api.post(
      `${MOBILE_API_BASE_URL}/user-goal`,
      payload
    );
    return response.data;
  },

  // 3. Get user goal
  getUserGoal: async (profileDocumentId) => {
    const response = await api.get(
      `${MOBILE_API_BASE_URL}/user-goal`,
      {
        params: { profileDocumentId },
      }
    );
    return response.data;
  },

  // 4. Get progress summary (weekly / monthly / yearly)
  getSummary: async (profileDocumentId, type = "weekly") => {
    const response = await api.get(
      `${MOBILE_API_BASE_URL}/progress-insight/summary`,
      {
        params: {
          profileDocumentId,
          type,
        },
      }
    );
    return response.data;
  },

  // 5. Get progress distribution
  getDistribution: async (profileDocumentId) => {
    const response = await api.get(
      `${MOBILE_API_BASE_URL}/progress-insight/distribution`,
      {
        params: { profileDocumentId },
      }
    );
    return response.data;
  },

  // 6. Get progress analytics
  getAnalytics: async (profileDocumentId) => {
    const response = await api.get(
      `${MOBILE_API_BASE_URL}/progress-insight/analytics`,
      {
        params: { profileDocumentId },
      }
    );
    return response.data;
  },

  // 7. Get progress analysis (weekly / monthly / yearly)
  getAnalysis: async (profileDocumentId, type = "monthly") => {
    const response = await api.get(
      `${MOBILE_API_BASE_URL}/progress-insight/analysis`,
      {
        params: {
          profileDocumentId,
          type,
        },
      }
    );
    return response.data;
  },
};


export const wellnessCategoriesService = {
  // Get all wellness categories (Web)
  getAllWellnessCategories: async (params = {}) => {
    const response = await api.get("/wellness-categories", { params });
    return response.data;
  },

  // Get wellness category details by documentId (Web)
  getWellnessCategoryById: async (documentId, params = {}) => {
    const response = await api.get(
      `/wellness-categories/${documentId}`,
      { params }
    );
    return response.data;
  },
};


export const subscriptionService = {
  // Get all subscription plans
  getSubscriptionPlans: async (params = {}) => {
    const response = await api.get(
      `${MOBILE_API_BASE_URL}/subscription-plans`,
      { params }
    );
    return response.data;
  },

  // Create Razorpay subscription
  createSubscription: async (
    profileDocumentId,
    subscriptionPlanDocumentId
  ) => {
    const response = await api.post(
      `${API_BASE_URL}/payments/create-order`,
      {
        profileDocumentId,
        subscriptionPlanDocumentId,
      }
    );

    return response.data;
  },
};

export const profileService = {
  // Get user's liked and saved library
  getLikedSavedLibrary: async (profileDocumentId) => {
    const response = await api.get(
      `/profile/${profileDocumentId}/liked-saved-library`
    );

    return response.data;
  },
};

export const elementTrackerService = {
  // Start user element tracking
  startElementTracking: async (profileDocumentId) => {
    const response = await api.post(
      `${MOBILE_API_BASE_URL}/user-element-trackings/start`,
      {
        app_profile: profileDocumentId,
      }
    );

    return response.data;
  },
  getElementTrackingQuestions: async () => {
    const response = await api.get(
      "/element-tracking-questions"
    );

    return response.data;
  },

    // Submit all element assessment answers in one request
  submitElementAnswer: async (answers) => {
    const response = await api.post(
      "/user-element-answers",
      answers
    );

    return response.data;
  },
    completeElementTracking: async (trackingId) => {
    const response = await api.post(
      `/user-element-trackings/${trackingId}/complete`
    );

    return response.data;
  },
    getElementTracking: async (trackingId) => {
    const response = await api.get(
      `/user-element-trackings/${trackingId}`
    );
    return response.data;
  },

    // Get profile recommendations
  getProfileRecommendations: async (profileDocumentId) => {
    const response = await api.get(
      `/app-profile/${profileDocumentId}/recommendations`
    );

    return response.data;
  },
};


export default api;
