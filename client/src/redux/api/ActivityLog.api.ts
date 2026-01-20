import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "@/utils/axios";
import { ACTIVITY_LOG_ENDPOINTS } from "@/utils/urls";

export interface ActivityLogData {
  id: number;
  userId: number | null;
  action: string;
  description: string | null;
  ip: string | null;
  timestamp: string;
  user?: {
    username: string;
    email: string;
  };
}


export const activityLogApi = createApi({
  reducerPath: "activityLogApi",
  baseQuery: axiosBaseQuery({ baseUrl: import.meta.env.VITE_BASE_URL }),
  endpoints: (builder) => ({
    getAllLogs: builder.query<ActivityLogData[], void>({
      queryFn: async (_arg, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: ACTIVITY_LOG_ENDPOINTS.GET_ALL, method: "GET" });
      },
    }),
  }),
});

export const { useGetAllLogsQuery } = activityLogApi;
