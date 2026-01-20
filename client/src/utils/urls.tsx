export const AUTH_ENDPOINTS = {
  SIGNUP: `auth/signup`,
  LOGIN: `auth/login-user`,
  LOGOUT: `auth/logout`,
  PROFILE: `auth/profile`,
  FORGOT_PASSWORD: `auth/forgot-password`,
  RESET_PASSWORD: (token: string) => `auth/reset-password/${token}`,
  VERIFY_EMAIL: (token: string) => `auth/verify-email/${token}`
};

export const QUERY_ENDPOINTS = {
  CREATE: "query/create-query",
  GET_ALL: "query/get-all-querys",
  GET_BY_ID: "query/get-query",
  UPDATEL_STATUS: "query/update-query-status",
  DELETE: "query/delete-query",
};

export const NEWSLETTER_ENDPOINTS = {
  NEWSLETTER_FORM: "newsletter-subscribers/", // POST
  GET_ALL: "newsletter-subscribers/",         // GET all subscribers
};


export const FRANCHISE_REQUEST_ENDPOINTS = {
  FRANCHISE_FORM: `franchise-request/create-franchise-request`,
  GET_ALL: `franchise-request/get-all-franchise-requests`,
  GET_BY_ID: `franchise-request/get-franchise-request`,
  UPDATE_STATUS: `franchise-request/update-franchise-request-status`,
  DELETE: `franchise-request/delete-franchise-request`,
};

export const INVESTMENT_ENDPOINTS = {
  CREATE: `investment-request/create-investment-request`,
  GET_ALL: `investment-request/get-all-investment-requests`,
  GET_BY_ID: `investment-request/get-investment-request`,
  UPDATE_STATUS: `investment-request/update-investment-request-status`,
  DELETE: `investment-request/delete-investment-request`,
};

export const ACTIVITY_LOG_ENDPOINTS = {
  GET_ALL: `activity-log/get-all-logs`,
};



export const BUYER_ENDPOINTS = {
  FRANCHISE_FORM: `franchise-request/create-franchise-request`,
};
export const SELLER_ENDPOINTS = {
  CREATE_LISTING: `business-listing/create-listing`,
  GET_ALL_LISTING: `business-listing/get-all`,
  GET_ALL_PUBLISHED_LISTING: `business-listing/get-all-published`,
  GET_ALL_PREMIUM_LISTING: `business-listing/get-all-premium`,
  GET_MY_LISTING: `business-listing/get-my-listing`,
  GET_LISTING_BY_ID: `business-listing/get-by-id`,
  PUBLISH_LISTING: `payments/create-session`,
  UPDATE_LISTING: `business-listing/update-listing`,
  DELETE_LISTING: `business-listing/delete-lisitng`,

};