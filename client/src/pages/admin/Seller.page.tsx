import { useState } from "react";
import {
  useGetAllListingsQuery,
  useGetMyListingsQuery,
  useDeleteListingMutation,
  usePublishListingMutation,
} from "@/redux/api/BusinessListing.api";
import {
  Trash2,
  Eye,
  Edit,
  Loader2,
  AlertCircle,
  RotateCw,
  Store,
  Plus,
} from "lucide-react";
import DeleteConfirmationModal from "@/components/admin/common/DeleteModal";
import BusinessListingForm from "@/components/admin/seller/businessListingForm.component";
import PublishConfirmationModal from "@/components/admin/seller/publishConfirmationModal.component";
import type { BusinessListingData } from "@/lib/types/businessListing.types";
import { useSelector } from "react-redux";
import type { RootState } from "@/redux/store";

const SellerManagementPage = () => {
  const user = useSelector((state: RootState) => state.user.user);
  const isAdmin = user?.role === "admin" || user?.role === "superadmin";

  // Use appropriate query based on role
  const {
    data: allResponse,
    isLoading: isAllLoading,
    error: allError,
  } = useGetAllListingsQuery(undefined, {
    skip: !isAdmin,
  });

  const {
    data: myResponse,
    isLoading: isMyLoading,
    error: myError,
  } = useGetMyListingsQuery(undefined, {
    skip: isAdmin,
  });

  const response = isAdmin ? allResponse : myResponse;
  const isLoading = isAdmin ? isAllLoading : isMyLoading;
  const error = isAdmin ? allError : myError;

  const listings = (
    Array.isArray(response) ? response : []
  ) as BusinessListingData[];

  const [deleteListing] = useDeleteListingMutation();
  const [publishListing, { isLoading: isPublishing }] =
    usePublishListingMutation();

  const [selectedListing, setSelectedListing] =
    useState<BusinessListingData | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showFormModal, setShowFormModal] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [listingToDelete, setListingToDelete] = useState<number | null>(null);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDelete = (id: number) => {
    setListingToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!listingToDelete) return;

    setDeletingId(listingToDelete);
    try {
      await deleteListing(listingToDelete).unwrap();
      setShowDeleteModal(false);
      setListingToDelete(null);
    } catch (err: unknown) {
      // Error handled by axiosBaseQuery
    } finally {
      setDeletingId(null);
    }
  };

  const handleViewDetails = (listing: BusinessListingData) => {
    setSelectedListing(listing);
    setShowDetailsModal(true);
  };

  const handleAddListing = () => {
    setFormMode("create");
    setSelectedListing(null);
    setShowFormModal(true);
  };

  const handleEditListing = (listing: BusinessListingData) => {
    setFormMode("edit");
    setSelectedListing(listing);
    setShowFormModal(true);
  };

  const handlePublishListing = (listing: BusinessListingData) => {
    setSelectedListing(listing);
    setShowPublishModal(true);
  };

  const confirmPublish = async () => {
    if (!selectedListing) return;
    try {
      const res = await publishListing({ id: selectedListing.id }).unwrap();
    
      window.location.href = res.url;
      setShowPublishModal(false);
      setSelectedListing(null);
    } catch (err: unknown) {
      // Error handled by axiosBaseQuery
    }
  };

  const handleCloseForm = () => {
    setShowFormModal(false);
    setSelectedListing(null);
  };

  const formatPrice = (price: string | number) => {
    const numericPrice = typeof price === "string" ? parseFloat(price) : price;

    return new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
    }).format(numericPrice);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative mb-6">
            <div className="w-20 h-20 border-4 border-indigo-200 rounded-full mx-auto"></div>
            <div className="w-20 h-20 border-4 border-[#16A0E6] rounded-full animate-spin border-t-transparent absolute top-0 left-1/2 -ml-10"></div>
          </div>
          <p className="text-gray-600 font-medium">
            Loading business listings...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    const errorMsg =
      (error as any)?.data?.message ||
      (error as any)?.message ||
      "We couldn't load the business listings. Please try again.";
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-10 h-10 text-red-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Oops! Something went wrong
          </h3>
          <p className="text-gray-600 mb-6">{errorMsg}</p>
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#16A0E6] to-[#EC21BB] text-white rounded-lg hover:opacity-90 transition-all shadow-lg hover:shadow-xl font-semibold"
          >
            <RotateCw className="w-5 h-5" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#16A0E6]/5 via-white to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {isAdmin ? "Business Listing Management" : "My Business Listings"}
            </h1>
            <p className="text-gray-600 mt-1">
              {isAdmin
                ? "Manage all business listings"
                : "Manage your business listings"}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={handleAddListing}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#16A0E6] to-[#EC21BB] text-white rounded-lg hover:opacity-90 transition-all shadow-lg hover:shadow-xl font-semibold"
            >
              <Plus className="w-5 h-5" />
              Add Listing
            </button>
            <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100 flex items-center gap-4 hover:shadow-lg transition-all min-w-[200px]">
              <div className="p-3 bg-gradient-to-br from-[#16A0E6] to-[#6606E4] rounded-lg shadow-sm">
                <Store className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                  Total Listings
                </p>
                <p className="text-2xl font-bold text-gray-900">
                  {listings?.length || 0}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Business Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {listings?.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <Store className="w-16 h-16 text-gray-300" />
                        <p className="text-gray-500 text-lg">
                          No listings found
                        </p>
                        <p className="text-gray-400 text-sm">
                          {isAdmin
                            ? "Business listings will appear here"
                            : "Create your first business listing"}
                        </p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  listings?.map((listing) => (
                    <tr
                      key={listing.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4 max-w-xs whitespace-normal break-words">
                        <div className="text-sm font-medium text-gray-900">
                          {listing.business_name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {listing.business_email}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">
                          {listing.category}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">
                          {listing.location}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900">
                          {formatPrice(listing.price)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <span
                          className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${listing.is_premium
                            ? "bg-purple-100 text-purple-800 border border-purple-200"
                            : "bg-gray-100 text-gray-800 border border-gray-200"
                            }`}
                        >
                          {listing.is_premium ? "Premium" : "Standard"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <span
                          className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${listing.is_published
                            ? "bg-purple-100 text-purple-800 border border-purple-200"
                            : "bg-gray-100 text-gray-800 border border-gray-200"
                            }`}
                        >
                          {listing.is_published ? "Published" : "Not Published"}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <div className="text-sm text-gray-600">
                          {new Date(listing.createdAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <div className="flex justify-center gap-3">
                          {!listing.is_published && (
                            <button
                              onClick={() => handlePublishListing(listing)}
                              className="text-orange-600 hover:text-orange-900 transition-colors p-1 hover:bg-orange-50 rounded"
                              title="Publish"
                            >
                              <Edit size={18} />
                            </button>
                          )}
                          <button
                            onClick={() => handleViewDetails(listing)}
                            className="text-blue-600 hover:text-blue-900 transition-colors p-1 hover:bg-blue-50 rounded"
                            title="View Details"
                          >
                            <Eye size={18} />
                          </button>

                          <button
                            onClick={() => handleEditListing(listing)}
                            className="text-green-600 hover:text-green-900 transition-colors p-1 hover:bg-green-50 rounded"
                            title="Edit"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(listing.id)}
                            className="text-red-600 hover:text-red-900 transition-colors p-1 hover:bg-red-50 rounded disabled:opacity-50"
                            title="Delete"
                            disabled={deletingId === listing.id}
                          >
                            {deletingId === listing.id ? (
                              <Loader2 size={18} className="animate-spin" />
                            ) : (
                              <Trash2 size={18} />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      {showDetailsModal && selectedListing && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col animate-scaleIn">
            <div className="bg-gradient-to-r from-[#16A0E6] to-[#EC21BB] px-6 py-5 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white uppercase tracking-wide">
                Business Details
              </h2>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-white/80 hover:text-white transition-colors text-3xl leading-none"
              >
                ×
              </button>
            </div>

            <div className="px-6 py-6 space-y-6 overflow-y-auto">
              {/* Business Images */}
              {selectedListing.business_images &&
                selectedListing.business_images.length > 0 && (
                  <div>
                    <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                      Business Images
                    </label>
                    <div className="mt-2 grid grid-cols-2 md:grid-cols-3 gap-4">
                      {selectedListing.business_images.map((image, index) => (
                        <img
                          key={index}
                          src={`${import.meta.env.VITE_BASE_URL}${image}`}
                          alt={`Business ${index + 1}`}
                          className="w-full h-32 object-cover rounded-lg border border-gray-200"
                        />
                      ))}
                    </div>
                  </div>
                )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Business Name
                  </label>
                  <p className="mt-1 text-gray-900 font-medium">
                    {selectedListing.business_name}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Email
                  </label>
                  <p className="mt-1 text-gray-900 font-medium">
                    {selectedListing.business_email}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Category
                  </label>
                  <p className="mt-1 text-gray-900 font-medium">
                    {selectedListing.category}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Sale Type
                  </label>
                  <p className="mt-1 text-gray-900 font-medium">
                    {selectedListing.sale_type}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Location
                  </label>
                  <p className="mt-1 text-gray-900 font-medium">
                    {selectedListing.location}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Price
                  </label>
                  <p className="mt-1 text-gray-900 font-medium">
                    {formatPrice(selectedListing.price)}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Business Turnover
                  </label>
                  <p className="mt-1 text-gray-900 font-medium">
                    {selectedListing.business_turnover}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Trading Hours
                  </label>
                  <p className="mt-1 text-gray-900 font-medium">
                    {selectedListing.trading_hours}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Contact Number
                  </label>
                  <p className="mt-1 text-gray-900 font-medium">
                    {selectedListing.contact_number}
                  </p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Type
                  </label>
                  <div className="mt-1">
                    <span
                      className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${selectedListing.is_premium
                        ? "bg-purple-100 text-purple-800 border border-purple-200"
                        : "bg-gray-100 text-gray-800 border border-gray-200"
                        }`}
                    >
                      {selectedListing.is_premium ? "Premium" : "Standard"}
                    </span>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Status
                  </label>
                  <div className="mt-1">
                    <span
                      className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${selectedListing.is_published
                        ? "bg-green-100 text-green-800 border border-green-200"
                        : "bg-red-100 text-red-800 border border-red-200"
                        }`}
                    >
                      {selectedListing.is_published
                        ? "Published"
                        : "Not Published"}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Created At
                  </label>
                  <p className="mt-1 text-gray-900 font-medium">
                    {new Date(selectedListing.createdAt).toLocaleString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Published At
                  </label>
                  <p className="mt-1 text-gray-900 font-medium">
                    {selectedListing.published_at
                      ? new Date(selectedListing.published_at).toLocaleString()
                      : "Not Published"}
                  </p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Expires At
                  </label>
                  <p className="mt-1 text-gray-900 font-medium">
                    {selectedListing.package_expiry
                      ? new Date(
                        selectedListing.package_expiry,
                      ).toLocaleString()
                      : "Not Published"}
                  </p>
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                  Description
                </label>
                <div className="mt-2 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-gray-900 whitespace-pre-wrap">
                    {selectedListing.business_description}
                  </p>
                </div>
              </div>

              {selectedListing.business_video && (
                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
                    Business Video
                  </label>
                  <div className="mt-2">
                    <video
                      controls
                      className="w-full rounded-lg border border-gray-200"
                      src={`${import.meta.env.VITE_BASE_URL}${selectedListing.business_video}`}
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="sticky bottom-0 bg-gray-50 px-6 py-4 flex justify-end border-t border-gray-100">
              <button
                onClick={() => setShowDetailsModal(false)}
                className="px-8 py-2.5 bg-gray-800 text-white rounded-xl hover:bg-black transition-all font-semibold shadow-md active:scale-95"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={showDeleteModal}
        title="Delete Business Listing"
        description="Are you sure you want to delete this business listing? This action cannot be undone."
        isLoading={deletingId === listingToDelete}
        onCancel={() => {
          setShowDeleteModal(false);
          setListingToDelete(null);
        }}
        onConfirm={confirmDelete}
      />

      {/* Publish Confirmation Modal */}
      <PublishConfirmationModal
        isOpen={showPublishModal}
        onClose={() => {
          setShowPublishModal(false);
          setSelectedListing(null);
        }}
        onConfirm={confirmPublish}
        isPublishing={isPublishing}
        listingName={selectedListing?.business_name}
      />

      {/* Business Listing Form Modal */}
      <BusinessListingForm
        isOpen={showFormModal}
        onClose={handleCloseForm}
        listing={selectedListing}
        mode={formMode}
      />
    </div>
  );
};

export default SellerManagementPage;
