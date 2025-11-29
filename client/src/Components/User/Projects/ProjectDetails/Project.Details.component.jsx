import React from "react";
import { ArrowRight } from "lucide-react";

const ProjectDetailscomponent = ({ project }) => {
  return (
    <div className="child_container">
      <div className="flex flex-col md:flex-row container_difference">
        <div className="flex flex-col w-full md:w-2/5">
          {/* Left content remains the same */}
          <h2 className="subheading2 mb-2">
            <span className="text-black font-bold">Your</span> Approach
          </h2>
          <h2 className="subheading2 mb-6">
            <span className="text-black font-bold">and</span> Work Specifics
          </h2>
          <p className="text-gray-800 mb-8 content text-justify leading-[44px]">
            We begin by gathering requirements and creating BSD and SRS
            documents. The UI is designed in Figma and shared for approval
            before development. Once built, we conduct rigorous testing to
            ensure functionality and reliability.
          </p>
          <div className="flex items-center space-x-2 mt-8">
            <a
              href={project.url}
              className="text-black font-medium hover:underline"
            >
              Live Demo
            </a>
            <div className="bg-gray-300 rounded-full p-1">
              <ArrowRight className="h-5 w-5 text-gray-700" />
            </div>
          </div>
        </div>
        <div className="flex flex-col w-full md:w-3/5">
          <img
            src={project.image[0]}
            alt="R&B Global website showcase"
            fill
            className="object-fill lg:h-auto shadow-[0px_4px_21px_0px_rgba(0,0,0,0.25)]"
          />

          <div className="mt-10 flex flex-col sm:flex-row justify-between gap-y-4">
            {/* Left column */}
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-gray-500">
                  Client:{" "}
                  <span className="text-black font-medium">
                    {project.client}
                  </span>
                </p>
              </div>
              <div>
                <p className="text-gray-500">
                  Date:
                  <span className="text-black font-medium">
                    {" "}
                    {new Intl.DateTimeFormat("en-GB", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    }).format(new Date(project.date))}
                  </span>
                </p>
              </div>
            </div>

            {/* Right column */}
            <div className="flex flex-col gap-4">
              <div>
                <p className="text-gray-500">
                  Categories:{" "}
                  <span className="text-black font-medium">
                    {" "}
                    {project.category?.name}
                  </span>
                </p>
              </div>
              <div>
                <p className="text-gray-500">
                  Technology:
                  <span className="text-black font-medium">
                    {" "}
                    {project.technology}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 full_container">
        {project.image &&
          project.image.slice(1).map(
            (imageUrl, index) =>
              imageUrl && (
                <div
                  key={`project-image-${index + 1}`}
                  className="relative h-[200px] md:h-[250px] w-full overflow-hidden shadow-[0px_4px_21px_0px_rgba(0,0,0,0.25)]"
                >
                  <img
                    src={imageUrl}
                    alt={`${project.name} - Image ${index + 2}`}
                    className="object-cover w-full h-full"
                  />
                </div>
              )
          )}
      </div>
    </div>
  );
};

export default ProjectDetailscomponent;
