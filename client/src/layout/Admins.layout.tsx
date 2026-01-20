import React from "react";
import PrivateRoute from "./ProtectedRoutes";
import Layout from "@/components/admin/Navbar"
const AdminLayout: React.FC = () => {
  return (
    <>
    <PrivateRoute>
      <Layout/>
     </PrivateRoute>
    </>
  );
};

export default AdminLayout;
