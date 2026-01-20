import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosBaseQuery } from "@/utils/axios";
import type { NewsletterFormRequest, NewsletterFormResponse } from "@/lib/types/newsletter.types";
import { NEWSLETTER_ENDPOINTS } from "@/utils/urls";

export const newsletterApi = createApi({
  reducerPath: "newsletterApi",
  baseQuery: axiosBaseQuery({ baseUrl: import.meta.env.VITE_BASE_URL }),
  endpoints: (builder) => ({
    newsletterForm: builder.mutation<NewsletterFormResponse, NewsletterFormRequest>({
      queryFn: async (arg, _api, _extraOptions, baseQuery) => {
        return baseQuery({
          url: NEWSLETTER_ENDPOINTS.NEWSLETTER_FORM,
          method: "POST",
          body: arg,
        });
      },
    }),
    getAllSubscribers: builder.query<NewsletterFormResponse[], void>({
      queryFn: async (_arg, _api, _extraOptions, baseQuery) => {
        return baseQuery({ url: NEWSLETTER_ENDPOINTS.GET_ALL, method: "GET" });
      },
    }),
  }),
});

export const { useNewsletterFormMutation, useGetAllSubscribersQuery } = newsletterApi;
