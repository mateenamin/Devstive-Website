import axios from "axios";
import type { AxiosRequestConfig, AxiosResponse } from "axios";
import toast from "react-hot-toast";
import type { RootState } from "@/redux/store";
import { store } from "@/redux/store";
import { AxiosHeaders } from "axios";

// Pending requests map
const pendingRequests = new Map<string, { cancel: () => void }>();

// Concurrency Queue
class ConcurrencyQueue {
  private maxConcurrent: number;
  private queue: Array<any>;
  private activeCount: number;

  constructor(maxConcurrent = 5) {
    this.maxConcurrent = Math.max(1, Number(maxConcurrent) || 1);
    this.queue = [];
    this.activeCount = 0;
  }

  setLimit(limit: number) {
    this.maxConcurrent = Math.max(1, Number(limit) || 1);
    this.dequeue();
  }

  enqueue<T>(fn: () => Promise<T>): Promise<T> {
    return new Promise((resolve, reject) => {
      this.queue.push({ fn, resolve, reject });
      this.dequeue();
    });
  }

  clear() {
    this.queue = [];
  }

  get size() {
    return this.queue.length;
  }

  private dequeue() {
    while (this.activeCount < this.maxConcurrent && this.queue.length > 0) {
      const task = this.queue.shift();
      this.activeCount++;
      Promise.resolve()
        .then(task.fn)
        .then((result) => task.resolve(result))
        .catch((error) => task.reject(error))
        .finally(() => {
          this.activeCount--;
          this.dequeue();
        });
    }
  }
}

const requestQueue = new ConcurrencyQueue(5);

export const setRequestConcurrency = (limit: number) => requestQueue.setLimit(limit);
export const pendingQueueSize = () => requestQueue.size;
export const clearPendingQueue = () => requestQueue.clear();

// Axios instance
const axiosInstance = axios.create({
  timeout: 60000,
  timeoutErrorMessage: "Request timeout - please try again",
});

// Request interceptor
axiosInstance.interceptors.request.use((config) => {
  // Get token from Redux store
  const state: RootState = store.getState();
  const token = state.user.token; // adjust if your slice path is different

  
if (token) {
  config.headers = AxiosHeaders.from(config.headers);
  config.headers.set("Authorization", `Bearer ${token}`);
}

  return config;
});

// Types for axiosBaseQuery
interface AxiosBaseQueryArgs {
  url: string;
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: any;
  params?: Record<string, any>;
  headers?: Record<string, string>;
  timeout?: number;
  cancelPrevious?: boolean;
  silent?: boolean;
}

interface AxiosBaseQueryResult<T = any> {
  data?: T;
  error?: {
    status: number | string;
    data: any;
  };
}

// Modified axiosBaseQuery
export const axiosBaseQuery =
  ({
    baseUrl = "",
    onLogout,
  }: { baseUrl?: string; onLogout?: () => void } = {}) =>
  async ({
    url,
    method = "GET",
    body,
    params,
    headers = {},
    timeout,
    cancelPrevious = false,
    silent = false,
  }: AxiosBaseQueryArgs): Promise<AxiosBaseQueryResult> => {
    const fullUrl = baseUrl + url;
    const requestKey = `${method}-${fullUrl}`;

    try {
      if (cancelPrevious && pendingRequests.has(requestKey)) {
        const previousRequest = pendingRequests.get(requestKey);
        previousRequest?.cancel();
        pendingRequests.delete(requestKey);
      }

      const cancelTokenSource = axios.CancelToken.source();
      if (cancelPrevious) pendingRequests.set(requestKey, cancelTokenSource);

      const isFormData = typeof FormData !== "undefined" && body instanceof FormData;
      const hasFile =
        body &&
        typeof body === "object" &&
        (body.image || Object.values(body).some((v) => typeof File !== "undefined" && v instanceof File));

      const contentType = isFormData || hasFile ? "multipart/form-data" : "application/json";

      const config: AxiosRequestConfig = {
        url: fullUrl,
        method,
        data: body,
        params,
        timeout: timeout || 30000,
        cancelToken: cancelTokenSource.token,
        headers: {
          "Content-Type": contentType,
          ...headers,
        },
      };

      const result: AxiosResponse = await requestQueue.enqueue(() => axiosInstance(config));

      if (cancelPrevious) pendingRequests.delete(requestKey);

      if (!silent && method !== "GET" && result.data?.message) {
        const isSuccess = result.status >= 200 && result.status < 300;
        toast[isSuccess ? "success" : "error"](result.data.message);
      }

      return { data: result.data };
    } catch (axiosError: any) {
      if (cancelPrevious) pendingRequests.delete(requestKey);

      if (axios.isCancel(axiosError)) {
        return { error: { status: "CANCELLED", data: "Request was cancelled" } };
      }

      const status = axiosError?.response?.status || "NETWORK_ERROR";
      const errorData = axiosError?.response?.data || axiosError?.message;

      // handle logout callback
      if (status === 401 && onLogout) {
        onLogout();
      }

      if (!silent && status !== 401) {
        let errorMessage = "An error occurred!";
        if (errorData?.message) errorMessage = errorData.message;
        toast.error(errorMessage);
      }

      return { error: { status, data: errorData } };
    }
  };

// Cancel utilities
export const cancelAllPendingRequests = () => {
  pendingRequests.forEach((cancelTokenSource) => cancelTokenSource?.cancel?.());
  pendingRequests.clear();
};

export const cancelRequest = (method: string, url: string) => {
  const requestKey = `${method}-${url}`;
  const cancelTokenSource = pendingRequests.get(requestKey);
  cancelTokenSource?.cancel?.();
  pendingRequests.delete(requestKey);
};
