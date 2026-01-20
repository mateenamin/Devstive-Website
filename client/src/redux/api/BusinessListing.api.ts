import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "@/utils/axios";
import { SELLER_ENDPOINTS } from "@/utils/urls";
import type { BusinessListingData, CreateBusinessListingPayload, UpdateBusinessListingPayload, PublishListingPayload,PublishListingResponse } from "@/lib/types/businessListing.types";

export const businessListingApi = createApi({
  reducerPath: "businessListingApi",
  baseQuery: axiosBaseQuery({ baseUrl: import.meta.env.VITE_BASE_URL }),
  tagTypes: ["BusinessListing"],
  endpoints: (builder) => ({
    getAllListings: builder.query<BusinessListingData[], void>({
      queryFn: async (_arg, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: SELLER_ENDPOINTS.GET_ALL_LISTING, method: "GET" });
      },
      providesTags: ["BusinessListing"],
    }),
    getAllPublishedListings: builder.query<BusinessListingData[], void>({
      queryFn: async (_arg, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: SELLER_ENDPOINTS.GET_ALL_PUBLISHED_LISTING, method: "GET" });
      },
      providesTags: ["BusinessListing"],
    }),

    getAllPremiumListings: builder.query<BusinessListingData[], void>({
      queryFn: async (_arg, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: SELLER_ENDPOINTS.GET_ALL_PREMIUM_LISTING, method: "GET" });
      },
      providesTags: ["BusinessListing"],
    }),
    
    getMyListings: builder.query<BusinessListingData[], void>({
      queryFn: async (_arg, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: SELLER_ENDPOINTS.GET_MY_LISTING, method: "GET" });
      },
      providesTags: ["BusinessListing"],
    }),
    
    getListingById: builder.query<BusinessListingData, number>({
      queryFn: async (id, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: `${SELLER_ENDPOINTS.GET_LISTING_BY_ID}/${id}`, method: "GET" });
      },
      providesTags: (_result, _error, id) => [{ type: "BusinessListing", id }],
    }),
    
    createListing: builder.mutation<CreateBusinessListingPayload, FormData>({
      queryFn: async (formData, _api, _extraOptions, baseQuery) => {
        return baseQuery({
          url: SELLER_ENDPOINTS.CREATE_LISTING,
          method: "POST",
          body: formData,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
      },
      invalidatesTags: ["BusinessListing"],
    }),

    publishListing: builder.mutation<PublishListingResponse, PublishListingPayload>({
      queryFn: async ({ id }, _api, _extraOptions, baseQuery) => {
        return baseQuery({
          url: `${SELLER_ENDPOINTS.PUBLISH_LISTING}`,
          method: "POST",
          body: { listingId: id },
        });
      },
      invalidatesTags: (_result, _error, { id }) => [{ type: "BusinessListing", id }, "BusinessListing"],
    }),
    
    updateListing: builder.mutation<UpdateBusinessListingPayload, { id: number; formData: FormData }>({
      queryFn: async ({ id, formData }, _api, _extraOptions, baseQuery) => {
        return baseQuery({
          url: `${SELLER_ENDPOINTS.UPDATE_LISTING}/${id}`,
          method: "PUT",
          body: formData,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
      },
      invalidatesTags: (_result, _error, { id }) => [{ type: "BusinessListing", id }, "BusinessListing"],
    }),
    
    deleteListing: builder.mutation<void, number>({
      queryFn: async (id, _api, _extraOptions, baseQuery) => {
        return baseQuery({
          url: `${SELLER_ENDPOINTS.DELETE_LISTING}/${id}`,
          method: "DELETE",
        });
      },
      invalidatesTags: ["BusinessListing"],
    }),
  }),
});

export const {
  useGetAllListingsQuery,
  useGetAllPublishedListingsQuery,
  useGetAllPremiumListingsQuery,
  useGetMyListingsQuery,
  useGetListingByIdQuery,
  useCreateListingMutation,
  usePublishListingMutation,
  useUpdateListingMutation,
  useDeleteListingMutation,
} = businessListingApi;