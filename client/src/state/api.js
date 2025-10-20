import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
  reducerPath: "ecoApi",
  baseQuery: fetchBaseQuery({
    baseUrl: process.env.REACT_APP_BASE_URL,
    prepareHeaders: (headers) => {
      const token = JSON.parse(localStorage.getItem("userInfoEcoTrack"))?.token;
      console.log("JWT token in headers:", token); // debug
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["User", "EcoTips", "Carbon", "News", "WHO", "Badge"],
  endpoints: (build) => ({
    // Auth
    login: build.mutation({
      query: (data) => ({ url: "auth/login", method: "POST", body: data }),
    }),
    register: build.mutation({
      query: (data) => ({ url: "auth/register", method: "POST", body: data }),
    }),
    logout: build.mutation({
      query: () => ({ url: "auth/logout", method: "POST" }),
    }),

    // User
    getUser: build.query({
      query: () => "userdata/get-user",
    }),

    // Admin endpoints
    getAllUsers: build.query({
      query: () => "/api/admin/users",
      providesTags: ["User"],
    }),
    getAllEcoTips: build.query({
      query: () => "/api/admin/eco-tips",
      providesTags: ["EcoTips"],
    }),
    getAllWhoStandards: build.query({
      query: () => "/api/admin/who-standards",
      providesTags: ["WHO"],
    }),
    getAdminStats: build.query({
      query: () => "/api/admin/stats",
      providesTags: ["User", "EcoTips", "WHO"],
    }),
    createEcoTip: build.mutation({
      query: (tip) => ({ url: "/api/admin/eco-tips", method: "POST", body: tip }),
      invalidatesTags: ["EcoTips"],
    }),
    updateEcoTip: build.mutation({
      query: ({ id, ...tip }) => ({ url: `/api/admin/eco-tips/${id}`, method: "PUT", body: tip }),
      invalidatesTags: ["EcoTips"],
    }),
    deleteEcoTip: build.mutation({
      query: (id) => ({ url: `/api/admin/eco-tips/${id}`, method: "DELETE" }),
      invalidatesTags: ["EcoTips"],
    }),
    createWhoStandard: build.mutation({
      query: (data) => ({ url: "/api/admin/who-standards", method: "POST", body: data }),
      invalidatesTags: ["WHO"],
    }),
    updateWhoStandard: build.mutation({
      query: ({ id, ...data }) => ({ url: `/api/admin/who-standards/${id}`, method: "PUT", body: data }),
      invalidatesTags: ["WHO"],
    }),
    deleteWhoStandard: build.mutation({
      query: (id) => ({ url: `/api/admin/who-standards/${id}`, method: "DELETE" }),
      invalidatesTags: ["WHO"],
    }),

    // Random tips
    getRandomOneTip: build.query({ query: () => "/eco-tips/get-one", providesTags: ["EcoTips"] }),
    getRandomWhoStandards: build.query({ query: () => "/who-standards/get-random", providesTags: ["WHO"] }),
    getRandomEcofriendlyTips: build.query({ query: () => "/eco-tips/get-random", providesTags: ["EcoTips"] }),
    getOneTip: build.query({ query: () => "/eco-tips/get-one", providesTags: ["EcoTips"] }),

    // Carbon
    getCarbonStats: build.query({
      query: ({ year, month }) => `/carbon/get-stats/${year}/${month}`,
      providesTags: ["Carbon"],
    }),
    getTwelveMonthCarbon: build.query({
      query: () => "/carbon/get-twelve-month",
      providesTags: ["Carbon"],
    }),
    saveCarbonData: build.mutation({
      query: (data) => ({ url: "/carbon/save", method: "POST", body: data }),
      invalidatesTags: ["Carbon"],
    }),

     // Badge endpoints
  getAllBadges: build.query({
    query: () => "/api/admin/badges",
    providesTags: ["Badge"],
  }),
  createBadge: build.mutation({
    query: (badge) => ({
      url: "/api/admin/badges",
      method: "POST",
      body: badge,
    }),
    invalidatesTags: ["Badge"],
  }),
  updateBadge: build.mutation({
    query: ({ id, ...data }) => ({
      url: `/api/admin/badges/${id}`,
      method: "PUT",
      body: data,
    }),
    invalidatesTags: ["Badge"],
  }),
  deleteBadge: build.mutation({
    query: (id) => ({
      url: `/api/admin/badges/${id}`,
      method: "DELETE",
    }),
    invalidatesTags: ["Badge"],
  }),

  assignBadge: build.mutation({
  query: ({ userId, badgeId }) => ({
    url: "/api/admin/assign-badge",
    method: "POST",
    body: { userId, badgeId },
  }),
  invalidatesTags: ["User"], // to refresh users list
}),


    // News
    getGlobalNews: build.query({
      query: ({ page, pageSize }) => `/news/get-global-news?page=${page}&pageSize=${pageSize}`,
      providesTags: ["News"],
    }),
    getLocalNews: build.query({
      query: ({ page, pageSize }) => `/news/get-local-news?page=${page}&pageSize=${pageSize}`,
      providesTags: ["News"],
    }),
    getTopHeadlines: build.query({
      query: ({ page, pageSize }) => `/news/get-top-headlines?page=${page}&pageSize=${pageSize}`,
      providesTags: ["News"],
    }),
  }),
});




export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useGetUserQuery,
  useGetAllUsersQuery,
  useGetAllEcoTipsQuery,
  useGetAllWhoStandardsQuery,
  useGetAdminStatsQuery,
  useCreateEcoTipMutation,
  useUpdateEcoTipMutation,
  useDeleteEcoTipMutation,
  useCreateWhoStandardMutation,
  useUpdateWhoStandardMutation,
  useDeleteWhoStandardMutation,
  useGetRandomOneTipQuery,
  useGetRandomWhoStandardsQuery,
  useGetRandomEcofriendlyTipsQuery,
  useGetOneTipQuery,
  useGetCarbonStatsQuery,
  useGetTwelveMonthCarbonQuery,
  useSaveCarbonDataMutation,
  useGetGlobalNewsQuery,
  useGetLocalNewsQuery,
  useGetTopHeadlinesQuery,
  useGetAllBadgesQuery,
  useCreateBadgeMutation,
  useUpdateBadgeMutation,
  useDeleteBadgeMutation,
  useAssignBadgeMutation,
} = api;
