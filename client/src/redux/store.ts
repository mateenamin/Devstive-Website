import { configureStore, combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage";
import { persistStore, persistReducer } from "redux-persist";
// slices
import userReducer from "./slices/User";

// API
import { authApi } from "./api/Auth.api";
import { queryApi } from "./api/Query.api";
import { franchiseRequestApi } from "./api/FranchiseRequest.api";
import { investmentRequestApi } from "./api/InvestmentRequest.api";
import { newsletterApi } from "./api/Newsletter.api";
import { activityLogApi } from "./api/ActivityLog.api";
import { businessListingApi } from "./api/BusinessListing.api";


const rootReducer = combineReducers({
  user: userReducer,
  [authApi.reducerPath]: authApi.reducer,
  [queryApi.reducerPath]: queryApi.reducer,
  [franchiseRequestApi.reducerPath]: franchiseRequestApi.reducer,
  [investmentRequestApi.reducerPath]: investmentRequestApi.reducer,
  [newsletterApi.reducerPath]: newsletterApi.reducer,
  [activityLogApi.reducerPath]: activityLogApi.reducer,
  [businessListingApi.reducerPath]: businessListingApi.reducer,

});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["user"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }).concat(
      authApi.middleware,
      queryApi.middleware,
      franchiseRequestApi.middleware,
      investmentRequestApi.middleware,
      newsletterApi.middleware,
      activityLogApi.middleware,
      businessListingApi.middleware,
      
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const persistor = persistStore(store);

export default store;
