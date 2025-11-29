import { useState } from "react";
import { toast } from "react-toastify";

// Icons
import { Eye, Pen, ChevronDown, Trash2Icon } from "lucide-react";
import noimage from "/Common/noimage.png";

// Reusable Components
import SearchBar from "../../Common/Admin/SearchBar.admin.component";

// Modals
import ViewModal from "../../../Modals/Admin/Common/ViewModel";
import ProjectUpdateModal from "../../../Modals/Admin/Project/UpdateProject.Modal";

const Projects = ({
  projects,
  onDeleteProject,
  getProjects,
  onDelete,
  permissions,
}) => {
  console.log("Projects are",projects)
  const [isOpen, setisOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isView_ModelOpen, setIsView_ModelOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isProject_Update_ModalOpen, setIsProject_Update_ModalOpen] =
    useState(false);
  const projectsPerPage = 10;
  const [searchTerm, setSearchTerm] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  // const token = localStorage.getItem("token");
  const openModal = () => setisOpen(true);
  const closeModal = () => setisOpen(false);

  const indexOfLastProjects = currentPage * projectsPerPage;
  const indexOfFirstProjects = indexOfLastProjects - projectsPerPage;

  const filteredProjects = projects.filter(
    (project) =>
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.projectCode?.toLowerCase().includes(searchTerm.toLowerCase()) // Filter by name
  );

  const currentProjects = filteredProjects.slice(
    indexOfFirstProjects,
    indexOfLastProjects
  );
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };
  const openView_Model = (project) => {
    setSelectedProject(project);
    setIsView_ModelOpen(true);
  };
  const closeView_Model = () => {
    setSelectedProject(null);
    setIsView_ModelOpen(false);
  };

  const openUpdateModal = (project) => {
    setSelectedProject(project); // Set the selected product
    setIsModalOpen(false); // Close previous modal
    setIsProject_Update_ModalOpen(true);
  };
  const closeUpdateModal = () => {
    setIsProject_Update_ModalOpen(false);
    getProjects();
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    setCurrentPage(1); // Reset to page 1 when searching
  };

  return (
    <div className="w-full isolate_bars text-center">
      <div className="flex flex-col items-center rounded-lg  justify-between gap-4 tablepadding  bg-white transition-transform duration-300">
        <div className="flex w-full justify-between">
          <h1 className="subheading3 font-semibold">Project Management</h1>
          <div className="relative">
            <SearchBar
              placeholder="Search by Code/Name......"
              onSearch={handleSearch}
            />
          </div>
        </div>

        {/* Table */}
        <div className=" w-full scrollbar-hide">
          <table className="w-full text-sm divide-y divide-gray-200">
            <thead>
              <tr className="border-b ">
              <th className="w-1/4 py-3 text-left minicontent font-semibold">
                  Image
                </th>
                <th className="w-1/4  py-3 text-left  minicontent font-semibold">
                  Name
                </th>
                <th className="w-1/4 py-3 text-left  minicontent font-semibold">
                 Category
                </th>
                <th className="w-1/4 py-3 text-center minicontent font-semibold">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {currentProjects.map((project) => (
                <tr key={project.id} className=" border-bggray">
                  <td className="py-4 text-gray-600 w-16 px-2">
                      <img
                        src={project?.image[0] ? `${project.image[0]}` : noimage}
                        alt={project.name}
                        className="w-16 h-16 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => handleImageClick(project?.images[0])}
                        onError={(e) => {
                          e.target.src = noimage; // Use default image on error
                        
                        }}
                      />
                    </td>
               
                  <td className="py-4 minicontent text-left  ">
                    {project.name}
                  </td>
                  <td className="py-4 minicontent text-left">
                    {project.category.name}
                  </td>
                  <td className="py-4 ">
                    <div className="flex items-center justify-center space-x-2">
                      <button
                        className="p-2  hover:bg-bggray rounded-full"
                        onClick={() => openView_Model(project)}
                      >
                        <Eye className="w-5 h-5 text-primary " />
                      </button>
                      <button
                        className="p-2 hover:bg-bggray rounded-full"
                        onClick={() => openUpdateModal(project)}
                      >
                        <Pen className="w-5 h-5 text-orange" />
                      </button>
                      {permissions && permissions.role === "superAdmin" ? (
                        <button
                          disabled={onDelete}
                          className="p-2 hover:bg-bggray rounded-full"
                          onClick={() => onDeleteProject(project._id)}
                        >
                          {onDelete ? (
                            <img
                              src="/Common/formloader.gif"
                              alt="Loading..."
                              className="h-6 w-6"
                            /> // ✅ Show GIF
                          ) : (
                            <Trash2Icon className="w-5 h-5 text-error" />
                          )}
                        </button>
                      ) : (
                        ""
                      )}
                    
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="w-full flex justify-end items-end mt-4 text-xs sm:text-sm">
          <div className="flex gap-2">
            <button
              className={`w-8 h-8 flex items-center justify-center rounded border text-gray-500 ${
                currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
              }`}
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
            >
              ←
            </button>

            <button
              className={`w-8 h-8 flex items-center justify-center rounded border text-gray-500 ${
                currentPage === totalPages
                  ? "opacity-50 cursor-not-allowed"
                  : ""
              }`}
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
            >
              →
            </button>
          </div>
        </div>
      </div>
      <ViewModal
        isOpen={isView_ModelOpen}
        data={selectedProject}
        onClose={closeView_Model}
      />
      {isProject_Update_ModalOpen && (
        <ProjectUpdateModal
          isOpen={isProject_Update_ModalOpen}
          onClose={closeUpdateModal}
          project={selectedProject}
          fetchProjects={getProjects}
          // Pass the product data to modal
        />
      )}
    </div>
  );
};
export default Projects;