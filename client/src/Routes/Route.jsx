// Libraries

import React, { useEffect } from "react";
import ProjectsAdmin from "../Pages/Admin/ProjectsAdmin.page";
import Admin from "../Layout/Admin/Admin.Layout";
import { useDispatch, useSelector } from "react-redux";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";

// Layouts
import User_Layout from "../Layout/User/User.Layout";
import Admin_Layout from "../Layout/Admin/Admin.Layout";

// Pages
import Home from "../Pages/User/Home.Page";
import About from "../Pages/User/About.Page";
import Contact from "../Pages/User/Contact.Page";
import Projects_Page from "../Pages/User/Projects.Page";
import Project_Details_Page from "../Pages/User/Project.Details.Page";
import Career from "../Pages/User/Career.Page";
import Job_Detail from "../Pages/User/Job_Detail.page";
import Job_Form from "../Pages/User/Job_Form.page";
import Sub_Services from "../Pages/User/Sub_Services.page";
import Service_Detail from "../Pages/User/Service_Detail";
import Services from "../Pages/User/Services.Page";
import CategoryAdmin from "../Pages/Admin/CategoryAdmin.page";
import ServiceAdmin from "../Pages/Admin/ServiceAdmin.page";
import ProductAdmin from "../Pages/Admin/ProductAdmin.page";
import Privilege from "../Pages/Admin/PermissionAdmin.page";
import UserManagement from "../Pages/Admin/UserManagement.page";

// import Contact_Us        from "../Pages/User/Contact_Us.Page";
// import Exhibition        from "../Pages/User/Exhibition.page";
// import Our_Material      from "../Pages/User/Our_Material.Page";
// import Products          from "../Pages/User/Products.Page";
import Product_Details   from "../Pages/User/Product.Details.Page";

// Common Pages
import Page_404 from "../Pages/Common/404.Page";
import Scroll_Top from "../Components/Common/User/Scroll_Top.common";
import Project_Section from "../Components/User/Home/Project_Section.Component";
import Products from "../Components/User/Products/Products.Component";
import ScrollToTop from "../Components/Common/Scrolltotop.common";
import Login_Page from "../Pages/Admin/Admin.Login";
import LogsAdmin from "../Pages/Admin/LogsAdmin.page";
// import Login_Page             from "../Pages/Common/Login_Page.Page";
// import Signup            from "../Pages/Common/Signup.Page";
// import ScrollToTop       from "../Components/Common/ScrollToTop";

// Admin Pages
import Dashboard from "../Pages/Admin/Dashboard.page";
// import Category                from "../Pages/Admin/Category";
// import ProductsAdmin           from "../Pages/Admin/ProductsAdmin.page";
// import Enquiry                 from "../Pages/Admin/Enquiry.page";
// import UserManagement          from "../Pages/Admin/UserManagement.page";
// import Privilege               from "../Pages/Admin/Privilege.page";
// import Logs                    from "../Pages/Admin/Logs.page";
// import ExhibitionAdmin         from "../Pages/Admin/ExhibitionAdmin.page";

// Redux
// import { setUserDataFromLocalStorage } from "../Redux/reducers/Auth_Slice";
// import { fetchUserPermissions } from "../Redux/reducers/userRoleSlice";

const Router = () => {
  // const dispatch = useDispatch();

  const { isAuthenticated } = useSelector((state) => state.auth);
  // const isAuthenticated = true;
  // const { permissions } = useSelector((state) => state.userPermissions);

  // useEffect(() => {
  //   dispatch(setUserDataFromLocalStorage());
  // }, [dispatch]);

  // useEffect(() => {
  //   if (isAuthenticated) {
  //     dispatch(fetchUserPermissions());
  //   }
  // }, [dispatch, isAuthenticated]);

  // const isSuperAdmin = permissions?.role === "superAdmin";

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <>
          {/* <ScrollToTop /> */}
          <Scroll_Top />
          <ToastContainer position="top-center" autoClose={5000} />
          <User_Layout />
        </>
      ),
      children: [
        { path: "", element: <Home /> },
        { path: "services", element: <Services /> },
        { path: "services/sub-services/:id", element: <Sub_Services /> },
        { path: "services/service-detail/:id", element: <Service_Detail /> },
        { path: "about", element: <About /> },
        { path: "contact", element: <Contact /> },
        { path: "products", element: <Products /> },
        { path: "product-details", element: <Product_Details /> },
        { path: "projects", element: <Projects_Page /> },
        { path: "project-details", element: <Project_Details_Page /> },
        { path: "career", element: <Career /> },
        { path: "career/:id", element: <Job_Detail /> },
        { path: "career/form/:id", element: <Job_Form /> },

        // { path: "our_material", element: <Our_Material /> },
        // { path: "products", element: <Products /> },
        // { path: "products/:id", element: <Product_Details /> },
        // { path: "exhibition", element: <Exhibition /> },
        // { path: "contact_us", element: <Contact_Us /> },
        { path: "*", element: <Page_404 /> },
      ],
    },
    {
      path: "admin",
      element: (
        <>
          {/* <ScrollToTop /> */}
          {isAuthenticated ? (
            <>
              <Admin />
              <ToastContainer position="top-center" autoClose={5000} />
            </>
          ) : (
            <Login_Page />
          )}
        </>
      ),
      children: [
        { path: "", element: isAuthenticated ? <Dashboard /> : <Login_Page /> },
        { path: "login", element: isAuthenticated ? <Dashboard /> : <Login_Page /> },
        // {
        //   path: "category",
        //   element: isAuthenticated ? <Category /> : <Login_Page />,
        // },
        {
          path: "projects",
          element: isAuthenticated ? <ProjectsAdmin /> : <Login_Page />,
        },
        {
          path: "category",
          element: isAuthenticated ? <CategoryAdmin /> : <Login_Page />,
        },
        {
          path: "service",
          element: isAuthenticated ? <ServiceAdmin /> : <Login_Page />,
        },
        {
          path: "products",
          element: isAuthenticated ? <ProductAdmin /> : <Login_Page />,
        },
        {
          path: "logs",
          element: isAuthenticated ? <LogsAdmin /> : <Login_Page />,
        },
        {
          path: "permission",
          element: isAuthenticated ? <Privilege/> : <Login_Page />,
        },
        {
          path: "users",
          element: isAuthenticated ? <UserManagement/> : <Login_Page />,
        },
        // { path: "enquiry", element: isAuthenticated ? <Enquiry /> : <Login_Page /> },
        // {
        //   path: "reset-password/:token",
        //   element: isAuthenticated ? <Dashboard /> : <ResetPassword />,
        // },

        // Only allow superAdmin access
        // {
        //   path: "usermanagement",
        //   element: isAuthenticated ? (
        //     isSuperAdmin ? (
        //       <UserManagement />
        //     ) : (
        //       <Navigate to="/admin" />
        //     )
        //   ) : (
        //     <Login_Page />
        //   ),
        // },
        // {
        //   path: "privilege",
        //   element: isAuthenticated ? (
        //     isSuperAdmin ? (
        //       <Privilege />
        //     ) : (
        //       <Navigate to="/admin" />
        //     )
        //   ) : (
        //     <Login_Page />
        //   ),
        // },
        // {
        //   path: "logs",
        //   element: isAuthenticated ? (
        //     isSuperAdmin ? (
        //       <Logs />
        //     ) : (
        //       <Navigate to="/admin" />
        //     )
        //   ) : (
        //     <Login_Page />
        //   ),
        // },
        
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default Router;
