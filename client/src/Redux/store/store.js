import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../reducers/Auth_Slice";
import userPermissionsReducer from "../reducers/User_Role_Slice";
// Import your categorySlice

export const store = configureStore({
	reducer: {
		auth: authReducer, // Handles authentication
		userPermissions: userPermissionsReducer,
	},
});
