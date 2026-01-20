import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "@/utils/axios";
import type { QueryFormRequest, QueryFormResponse, QueryData } from "@/lib/types/query.types";
import { QUERY_ENDPOINTS } from "@/utils/urls";

export const queryApi = createApi({
  reducerPath: "queryApi",
  baseQuery: axiosBaseQuery({ baseUrl: import.meta.env.VITE_BASE_URL }),
  tagTypes: ['Query'], // Add cache tags
  endpoints: (builder) => ({
    createQuery: builder.mutation<QueryFormResponse, QueryFormRequest>({
      queryFn: async (arg, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: QUERY_ENDPOINTS.CREATE, method: "POST", body: arg });
      },
      invalidatesTags: ['Query'],
    }),
    getAllQueries: builder.query<QueryData[], void>({
      queryFn: async (_arg, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: QUERY_ENDPOINTS.GET_ALL, method: "GET" });
      },
      providesTags: ['Query'],
    }),
    getQueryById: builder.query<QueryFormResponse, string>({
      queryFn: async (id, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: `${QUERY_ENDPOINTS.GET_BY_ID}/${id}`, method: "GET" });
      },
      providesTags: ['Query'],
    }),
    updateQueryStatus: builder.mutation<QueryFormResponse, { id: number; status: string }>({
      queryFn: async (arg, _api, _extraOptions, baseQuery) => {
        return baseQuery({ 
          url: `${QUERY_ENDPOINTS.UPDATEL_STATUS}/${arg.id}`, 
          method: "PATCH", 
          body: { status: arg.status } 
        });
      },
      invalidatesTags: ['Query'],
    }),
    deleteQuery: builder.mutation<QueryFormResponse, number>({
      queryFn: async (id, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: `${QUERY_ENDPOINTS.DELETE}/${id}`, method: "DELETE" });
      },
      invalidatesTags: ['Query'],
    }),
  }),
});

export const {
  useCreateQueryMutation,
  useGetAllQueriesQuery,
  useGetQueryByIdQuery,
  useUpdateQueryStatusMutation,
  useDeleteQueryMutation,
} = queryApi;