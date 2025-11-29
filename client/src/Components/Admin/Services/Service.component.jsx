import { useState } from "react";

// Icons
import { Trash2Icon, Eye, Pen } from "lucide-react";
// import noimage from "/Common/noimage.png";
import SearchBar from "../../Common/Admin/SearchBar.admin.component";

// Modals
import ViewModal from "../../../Modals/Admin/Common/ViewModel";

import UpdateServiceModal from "../../../Modals/Admin/Services/UpdateService.Modal";
const ServiceTable = ({
  service,
    onDeleteService,
    fetchServices,
    onDelete,
  permissions,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isView_ModelOpen, setIsView_ModelOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [imgError, setImgError] = useState(false);
  const [isService_Update_ModalModalOpen, setIsService_Update_ModalModalOpen] =
    useState(false);

  const servicePerPage = 10;

  const handleSearch = (term) => {
    setSearchTerm(term);
    setCurrentPage(1); // Reset to page 1 when searching
  };

  const openView_Model = (service) => {
    setSelectedService(service);
    setIsView_ModelOpen(true);
  };

  const closeView_Model = () => {
    setSelectedService(null);
    setIsView_ModelOpen(false);
  };

  const indexOfLastServices = currentPage * servicePerPage;
  const indexOfFirstServices = indexOfLastServices - servicePerPage;

  // Search by service name
  const filteredServices = service.filter((service) =>
    service.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentServices = filteredServices.slice(
    indexOfFirstServices,
    indexOfLastServices
  );
  const totalPages = Math.ceil(filteredServices.length / servicePerPage);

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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const openUpdateModal = (service) => {
    setIsView_ModelOpen(false);
    setSelectedService(service);
    setIsService_Update_ModalModalOpen(true);
  };

  const closeUpdateModal = () => {
    setIsService_Update_ModalModalOpen(false);
    setSelectedService(null);
  };

  return (
    <div className="w-full isolate_bars text-center">
      <div className="flex flex-col items-center rounded-lg justify-between gap-4 tablepadding bg-white transition-transform duration-300">
        <div className="flex w-full justify-between">
          <h1 className="subheading3 font-semibold">Service Management</h1>
          <div className="relative">
            <SearchBar placeholder="Search by Name...." onSearch={handleSearch} />
          </div>
        </div>

        <div className="overflow-x-auto scrollbar-hide relative w-full">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="py-4 text-left minicontent font-semibold pl-12">
                  Name
                </th>
                <th className="py-4 text-center minicontent font-semibold">
                  Created At
                </th>
                <th className="py-4 text-center minicontent font-semibold">
                  Updated At
                </th>
                <th className="py-4 text-center minicontent font-semibold">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {currentServices.map((service) => (
                <tr
                  key={service._id}
                  className="border-b text-center minicontent border-bggray"
                >
                  <td className="py-4 text-gray-600 px-2 text-left minicontent pl-12">
                    {service.name}
                  </td>
                  <td className="py-4 text-gray-600">
                    {formatDate(service.createdAt)}
                  </td>
                  <td className="py-4 text-gray-600">
                    {formatDate(service.updatedAt)}
                  </td>
                  <td className="py-8 flex items-center justify-center">
                    <button
                      onClick={() => openView_Model(service)}
                      className="p-2 hover:bg-bggray rounded-full"
                    >
                      <Eye className="w-5 h-5 text-primary" />
                    </button>

                    {/* {permissions.role === "superAdmin" && ( */}
                    <button
                      onClick={() => openUpdateModal(service)}
                      className="p-2 hover:bg-bggray rounded-full"
                    >
                      <Pen className="w-5 h-5 text-orange" />
                    </button>
                    
                    {permissions.role === "superAdmin" && ( 
                    <button
                        disabled={onDelete}
                        onClick={() => onDeleteService(service._id)}
                        className="p-2 hover:bg-bggray rounded-full"
                      >
                        {onDelete ? (
                          <img
                            src="/Common/formloader.gif"
                            alt="Loading..."
                            className="h-6 w-6"
                          />
                        ) : (
                          <Trash2Icon className="w-5 h-5 text-error" />
                        )}
                      </button>
                    )} 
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
        data={selectedService}
        onClose={closeView_Model}
      />

      {isService_Update_ModalModalOpen && selectedService && (
        <UpdateServiceModal
          isOpen={isService_Update_ModalModalOpen}
          onClose={closeUpdateModal}
          service={selectedService}
          fetchApi={fetchServices}
        />
      )}
    </div>
  );
};

export default ServiceTable;
