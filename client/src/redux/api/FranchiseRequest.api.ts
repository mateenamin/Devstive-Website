// services/franchiseRequest/FranchiseRequest.api.ts
import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "@/utils/axios";
import type {
  FranchiseFormRequest,
  FranchiseFormResponse,
  FranchiseData,
} from "@/lib/types/franchiseRequest.types";
import { FRANCHISE_REQUEST_ENDPOINTS } from "@/utils/urls";

export const franchiseRequestApi = createApi({
  reducerPath: "franchiseRequestApi",

  baseQuery: axiosBaseQuery({
    baseUrl: import.meta.env.VITE_BASE_URL,
  }),
  tagTypes: ['Franchise'],
  endpoints: (builder) => ({
    franchiseRequestForm: builder.mutation<FranchiseFormResponse, FranchiseFormRequest>({
      queryFn: async (arg, _api, _extraOptions, baseQuery) => {
        return baseQuery({
          url: FRANCHISE_REQUEST_ENDPOINTS.FRANCHISE_FORM,
          method: "POST",
          body: arg,
        });
      },
      invalidatesTags: ['Franchise'],
    }),
    getAllFranchiseRequests: builder.query<FranchiseData[], void>({
      queryFn: async (_arg, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: FRANCHISE_REQUEST_ENDPOINTS.GET_ALL, method: "GET" });
      },
      providesTags: ['Franchise'],
    }),
    updateFranchiseStatus: builder.mutation<FranchiseFormResponse, { id: number; status: string }>({
      queryFn: async (arg, _api, _extraOptions, baseQuery) => {
        return baseQuery({ 
          url: `${FRANCHISE_REQUEST_ENDPOINTS.UPDATE_STATUS}/${arg.id}`, 
          method: "PUT", 
          body: { status: arg.status } 
        });
      },
      invalidatesTags: ['Franchise'],
    }),
    deleteFranchiseRequest: builder.mutation<FranchiseFormResponse, number>({
      queryFn: async (id, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: `${FRANCHISE_REQUEST_ENDPOINTS.DELETE}/${id}`, method: "DELETE" });
      },
      invalidatesTags: ['Franchise'],
    }),
  }),
});

export const { 
  useFranchiseRequestFormMutation,
  useGetAllFranchiseRequestsQuery,
  useUpdateFranchiseStatusMutation,
  useDeleteFranchiseRequestMutation
} = franchiseRequestApi;