import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "@/utils/axios";
import type { InvestmentRequest, InvestmentResponse, InvestmentData } from "@/lib/types/investmentRequest.types";
import { INVESTMENT_ENDPOINTS } from "@/utils/urls";

export const investmentRequestApi = createApi({
  reducerPath: "investmentRequest",
  baseQuery: axiosBaseQuery({ baseUrl: import.meta.env.VITE_BASE_URL }),
  tagTypes: ['Investment'],
  endpoints: (builder) => ({
    createInvestment: builder.mutation<InvestmentResponse, InvestmentRequest>({
      queryFn: async (arg, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: INVESTMENT_ENDPOINTS.CREATE, method: "POST", body: arg });
      },
      invalidatesTags: ['Investment'],
    }),
    getAllInvestments: builder.query<InvestmentData[], void>({
      queryFn: async (_arg, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: INVESTMENT_ENDPOINTS.GET_ALL, method: "GET" });
      },
      providesTags: ['Investment'],
    }),
    getInvestmentById: builder.query<InvestmentResponse, string>({
      queryFn: async (id, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: `${INVESTMENT_ENDPOINTS.GET_BY_ID}/${id}`, method: "GET" });
      },
      providesTags: ['Investment'],
    }),
    updateInvestmentStatus: builder.mutation<InvestmentResponse, { id: number; status: string }>({
        queryFn: async (arg, _api, _extraOptions, baseQuery) => {
          return baseQuery({ 
            url: `${INVESTMENT_ENDPOINTS.UPDATE_STATUS}/${arg.id}`, 
            method: "PUT", 
            body: { status: arg.status } 
          });
        },
        invalidatesTags: ['Investment'],
      }),
    deleteInvestment: builder.mutation<InvestmentResponse, number>({
      queryFn: async (id, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: `${INVESTMENT_ENDPOINTS.DELETE}/${id}`, method: "DELETE" });
      },
      invalidatesTags: ['Investment'],
    }),
  }),
});

export const {
  useCreateInvestmentMutation,
  useGetAllInvestmentsQuery,
  useGetInvestmentByIdQuery,
  useUpdateInvestmentStatusMutation,
  useDeleteInvestmentMutation,
} = investmentRequestApi;
