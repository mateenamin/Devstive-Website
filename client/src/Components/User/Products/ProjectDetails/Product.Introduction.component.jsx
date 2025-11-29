import React from "react";
import Breadcrumb from "../../Common/Bread_Crumb";

const ProductIntroduction = ({ project }) => {
  console.log("Project data is", project);
  return (
    <>
      <section>
        <Breadcrumb
          homeLink="/products"
          homeText="Products"
          pageText={
            project?.category?.name
              ? `${project.category.name}-Details`
              : "Details"
          }
        />

        <div className="space-y-16 child_bars">
          <h2 className="heading font-thin text-bluedark">
            <span className="text-orange-500 font-bold capitalize">
              {project.name}
            </span>
          </h2>
          <p className="content text-graytext text-justify ">
            {project?.description
              ? `${project.description}`
              : "No details found"}
          </p>
        </div>
      </section>
    </>
  );
};

export default ProductIntroduction;
