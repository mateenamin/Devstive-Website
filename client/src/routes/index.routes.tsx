import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";

//User Layout
import UserLayout from "@/layout/user.layout";
import AdminLayout from "@/layout/Admins.layout";

// User Pages and components
// User Pages and components
import HomePage from "@/pages/user/home.page";
import AboutPage from "@/pages/user/about.page";
import ContactPage from "@/pages/user/contact.page";
import ServicesPage from "@/pages/user/services.page";
import ProjectsPage from "@/pages/user/projects.page";

// Common 404 Page
import NotFound from "@/pages/user/404.page";
import Login from "@/pages/admin/Login.page";
import Signup from "@/pages/admin/Signup.page";
import ForgotPassword from "@/pages/admin/ForgotPassword.page";
import ResetPassword from "@/pages/admin/ResetPassword.page";
import VerifyEmail from "@/pages/admin/VerfiyEmail.page";


//Admin Dashboard 
import DashboardPage from "@/pages/admin/Dashboard.page";
const Router = () => {


  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          <UserLayout />
        </>
      ),
      children: [
        { path: "", element: <HomePage /> },
        { path: "about", element: <AboutPage /> },
        { path: "contact", element: <ContactPage /> },
        { path: "services", element: <ServicesPage /> },
        { path: "projects", element: <ProjectsPage /> },
        // { path: "teams", element: <TeamsPage /> },
      ],
    
    },
    {
      path: "/admin",
      element: (
        <>
          <AdminLayout />
        </>
      ),
      children: [
        { path: "", element: <DashboardPage /> },
        { path: "dashboard", element: <DashboardPage /> },
        
        


      ],
    },
    {
      path: "/login",
      element: <Login />
    },
    {
      path: "/signup",
      element: <Signup />
    },
    {
      path: "/forgot-password",
      element: <ForgotPassword />
    },
    {
      path: "/reset-password/:token",
      element: <ResetPassword />
    },
    {
      path: "/verify-email/:token",
      element: <VerifyEmail />
    },
    {
      path: "*",
      element: <NotFound />
    }
  ] 
  );

  return <RouterProvider router={router} />;
};

export default Router;