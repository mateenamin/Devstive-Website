import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { fetchUserPermissions } from "../../Redux/reducers/User_Role_Slice";
import { useDispatch, useSelector } from "react-redux";
import AddMenu from "../../Components/Common/Admin/AddMenu.component";

//Component
import Loader from "../../Components/Common/Loader.common";

//Product

import Projects_Components from "../../Components/Admin/Projects/Projects.component";

import ProjectModal from "../../Modals/Admin/Project/AddProject.Modal";

import { Project_Get } from "../../Api/Admin/Project/Project.Api";

import { deleteProject } from "../../Api/Admin/Project/Project.Api";

const ProjectsAdmin = () => {
  const [projects, setProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const { permissions, isLoading, error } = useSelector(
    (state) => state.userPermissions
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const token = localStorage.getItem("DS_Token");
  const dispatch = useDispatch();

  const getProjects = async () => {
    try {
      const fetchedProjects = await Project_Get();
      // console.log(fetchedProducts);
      setProjects(fetchedProjects);
    } catch (error) {
      toast.error("Failed to fetch projects");
    } finally {
      setLoadingProjects(false);
    }
  };

  useEffect(() => {
    getProjects();
  }, []);

  useEffect(() => {
    dispatch(fetchUserPermissions());
  }, [dispatch]);

  const handleProject_Delete = async (projectId) => {
    setIsDeleting(true);
    try {
      await deleteProject(projectId, token);
      setProjects((prevProjects) =>
        prevProjects.filter((project) => project._id !== projectId)
      );
      toast.success("Project deleted successfully");
    } catch (error) {
      toast.error(error.message || "Failed to delete project");
    } finally {
      setIsDeleting(false);
    }
  };

  if (loadingProjects || isLoading) {
    return <Loader />;
  }
  if (loadingProjects) {
    return <Loader />;
  }

  return (
    <>
      <AddMenu
        Title={"Project"}
        description={
          "Start by stocking your store with products your customers will love"
        }
        buttontext={"Add Project"}
        ModelUrl={ProjectModal}
        fetchApi={getProjects}
        resource="projects"
      />
      <Projects_Components
        projects={projects}
        onDeleteProject={handleProject_Delete}
        onDelete={isDeleting}
        getProjects={getProjects}
        permissions={permissions}
      />
    </>
  );
};

export default ProjectsAdmin;
