import {
  createBrowserRouter,
  RouterProvider
} from "react-router-dom";

//User Layout
import UserLayout from "@/layout/user.layout";


// User Pages and components
import HomePage from "@/pages/user/home.page";
import AboutPage from "@/pages/user/about.page";
import ContactPage from "@/pages/user/contact.page";
import ServicesPage from "@/pages/user/services.page";
import ProjectsPage from "@/pages/user/projects.page";
// import TeamsPage from "@/pages/user/team.page";


// Common 404 Page
import NotFound from "@/pages/user/404.page";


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
      path: "*",
      element: <NotFound />
    }
   
]);

  return <RouterProvider router={router} />;
};

export default Router;