
import { useLocation } from "react-router-dom";


// components
import ProjectIntroduction from "../../Components/User/Projects/ProjectDetails/Project.Introduction.component";
import ProjectDetailscomponent from "../../Components/User/Projects/ProjectDetails/Project.Details.component";
import Project_Section from "../../Components/User/Home/Project_Section.Component";
import Contact_Section from "../../Components/User/Common/Contact_Section.component";

const Project_Details_Page = () => {
  const location = useLocation();
  const project = location.state?.project;

  if (!project) {
    return <p>No project data found.</p>;
  }

  return (
    <>
      <ProjectIntroduction project={project} />
      <ProjectDetailscomponent project={project}/>
      <Project_Section/>
      <Contact_Section/>
    </>
  );
};

export default Project_Details_Page;
