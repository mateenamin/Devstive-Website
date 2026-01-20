import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector  } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";
import type { RootState } from "@/redux/store";

interface PrivateRouteProps {
  children: React.ReactNode;
}


const useTypedSelector: TypedUseSelectorHook<RootState> = useSelector;

const PrivateRoute: React.FC<PrivateRouteProps> = ({ children }) => {
  const token = useTypedSelector((state:any) => state.user.token);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default PrivateRoute;
