import { useLocation } from "react-router-dom";
import Content_Section from "../../Components/User/Common/Contact_Section.component";
import ProductIntroduction from "../../Components/User/Products/ProjectDetails/Product.Introduction.component";
import ProjectDetailscomponent from "../../Components/User/Projects/ProjectDetails/Project.Details.component";
import Product_Section from "../../Components/User/Products/ProjectDetails/Product_Section";
import Contact_Section from "../../Components/User/Common/Contact_Section.component";

const Product_Detail = () => {
  const location = useLocation();
  // Check if location.state is defined and has the 'project' property
  const project = location.state ? location.state.project : null;

  if (!project) {
    return <p>No project data available.</p>; // Display message if project data is not available
  }

  return (
  <>
      <ProductIntroduction project={project} />
      <ProjectDetailscomponent project={project}/>
      <Product_Section/>
      <Contact_Section/>
    </>
  );
};

export default Product_Detail;
