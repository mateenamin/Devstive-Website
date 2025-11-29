import { useState } from "react";

// Icons
import { Trash2Icon, Eye, Pen } from "lucide-react";
// import noimage from "/Common/noimage.png";
import SearchBar from "../../Common/Admin/SearchBar.admin.component";

// Modals
import ViewModal from "../../../Modals/Admin/Common/ViewModel";
import UpdateCategory from "../../../Modals/Admin/Category/UpdateCategory.Modal";

const CategoryTable = ({
  categories,
  onDeleteCategory,
  fetchCategories,
  onDelete,
  permissions,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isView_ModelOpen, setIsView_ModelOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [imgError, setImgError] = useState(false);
  const [
    isCategory_Update_ModalModalOpen,
    setIsCategory_Update_ModalModalOpen,
  ] = useState(false);

  const categoriesPerPage = 10;

  const handleSearch = (term) => {
    setSearchTerm(term);
    setCurrentPage(1); // Reset to page 1 when searching
  };

  const openView_Model = (category) => {
    setSelectedCategory(category);
    setIsView_ModelOpen(true);
  };

  const closeView_Model = () => {
    setSelectedCategory(null);
    setIsView_ModelOpen(false);
  };

  const indexOfLastCategories = currentPage * categoriesPerPage;
  const indexOfFirstCategories = indexOfLastCategories - categoriesPerPage;

  // Search by category name
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentCategories = filteredCategories.slice(
    indexOfFirstCategories,
    indexOfLastCategories
  );
  const totalPages = Math.ceil(filteredCategories.length / categoriesPerPage);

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

  const openUpdateModal = (category) => {
    setIsView_ModelOpen(false);
    setSelectedCategory(category);
    setIsCategory_Update_ModalModalOpen(true);
  };

  const closeUpdateModal = () => {
    setIsCategory_Update_ModalModalOpen(false);
    setSelectedCategory(null);
  };

  return (
    <div className="w-full isolate_bars text-center">
      <div className="flex flex-col items-center rounded-lg justify-between gap-4 tablepadding bg-white transition-transform duration-300">
        <div className="flex w-full justify-between">
          <h1 className="subheading3 font-semibold">Category Management</h1>
          <div className="relative">
            <SearchBar
              placeholder="Search by Name...."
              onSearch={handleSearch}
            />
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
              {currentCategories.map((category) => (
                <tr
                  key={category._id}
                  className="border-b text-center minicontent border-bggray"
                >
                  <td className="py-4 text-gray-600 px-2 text-left minicontent pl-12">
                    {category.name}
                  </td>
                  <td className="py-4 text-gray-600">
                    {formatDate(category.createdAt)}
                  </td>
                  <td className="py-4 text-gray-600">
                    {formatDate(category.updatedAt)}
                  </td>
                  <td className="py-8 flex items-center justify-center">
                    <button
                      onClick={() => openView_Model(category)}
                      className="p-2 hover:bg-bggray rounded-full"
                    >
                      <Eye className="w-5 h-5 text-primary" />
                    </button>

                    {permissions.role === "superAdmin" && (
                      <button
                        onClick={() => openUpdateModal(category)}
                        className="p-2 hover:bg-bggray rounded-full"
                      >
                        <Pen className="w-5 h-5 text-orange" />
                      </button>
                    )}
                    {permissions.role === "superAdmin" && (
                      <button
                        disabled={onDelete}
                        onClick={() => onDeleteCategory(category._id)}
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
        data={selectedCategory}
        onClose={closeView_Model}
      />

      {isCategory_Update_ModalModalOpen && selectedCategory && (
        <UpdateCategory
          isOpen={isCategory_Update_ModalModalOpen}
          onClose={closeUpdateModal}
          categoryData={selectedCategory}
          fetchCategories={fetchCategories}
        />
      )}
    </div>
  );
};

export default CategoryTable;
