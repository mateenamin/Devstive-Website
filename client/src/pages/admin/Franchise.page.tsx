import { useState } from 'react';
import toast from 'react-hot-toast';
import { useGetAllFranchiseRequestsQuery, useDeleteFranchiseRequestMutation, useUpdateFranchiseStatusMutation } from '@/redux/api/FranchiseRequest.api';
import { Trash2, Eye, RefreshCw, Loader2, AlertCircle, RotateCw, Briefcase, User as UserIcon, Mail, Phone } from 'lucide-react';
import CustomDropdown from '@/components/user/common/CustomDropdown';
import type { FranchiseData } from '@/lib/types/franchiseRequest.types';

const FranchiseManagementPage = () => {
  const { data: response, isLoading, error } = useGetAllFranchiseRequestsQuery();
  
  const franchiseRequests = (Array.isArray(response) ? response : []) as FranchiseData[];
  
  const [deleteFranchise] = useDeleteFranchiseRequestMutation();
  const [updateFranchiseStatus, { isLoading: isUpdating }] = useUpdateFranchiseStatusMutation();
  
  const [selectedFranchise, setSelectedFranchise] = useState<FranchiseData | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [statusToUpdate, setStatusToUpdate] = useState('');
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const statusOptions = ['pending', 'under_review', 'approved', 'rejected'];

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this franchise request?')) {
      setDeletingId(id);
      try {
        await deleteFranchise(id).unwrap();
        // toast already handled by axiosBaseQuery
      } catch (err: any) {
        // toast already handled by axiosBaseQuery
      } finally {
        setDeletingId(null);
      }
    }
  };

  const handleViewDetails = (franchise: FranchiseData) => {
    setSelectedFranchise(franchise);
    setShowDetailsModal(true);
  };

  const handleUpdateStatus = (franchise: FranchiseData) => {
    setSelectedFranchise(franchise);
    setStatusToUpdate(franchise.status);
    setShowStatusModal(true);
    setIsDropdownOpen(false);
  };

const handleDropdownChange = (_name: string, value: string) => {
  setStatusToUpdate(value);
  setIsDropdownOpen(false); 
};

  const handleDropdownToggle = (_name: string) => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const submitStatusUpdate = async () => {
    if (!selectedFranchise) return;
    
    if (statusToUpdate === selectedFranchise.status) {
      toast.error('Please select a different status');
      return;
    }

    try {
      await updateFranchiseStatus({ 
        id: selectedFranchise.id, 
        status: statusToUpdate 
      }).unwrap();
      
      // toast already handled by axiosBaseQuery
      setShowStatusModal(false);
      setSelectedFranchise(null);
    } catch (err: any) {
      // toast already handled by axiosBaseQuery
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      approved: 'bg-green-100 text-green-800 border border-green-200',
      rejected: 'bg-red-100 text-red-800 border border-red-200',
      under_review: 'bg-blue-100 text-blue-800 border border-blue-200',
      pending: 'bg-yellow-100 text-yellow-800 border border-yellow-200'
    };
    return styles[status] || 'bg-gray-100 text-gray-800 border border-gray-200';
  };

  const formatStatusText = (status: string) => {
    return status.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative mb-6">
            <div className="w-20 h-20 border-4 border-indigo-200 rounded-full mx-auto"></div>
            <div className="w-20 h-20 border-4 border-[#16A0E6] rounded-full animate-spin border-t-transparent absolute top-0 left-1/2 -ml-10"></div>
          </div>
          <p className="content text-gray-600 font-medium">
            Loading franchise requests...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    const errorMsg = (error as any)?.data?.message || (error as any)?.message || "We couldn't load the requests. Please try again.";
    return (
      <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <AlertCircle className="w-10 h-10 text-red-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            Oops! Something went wrong
          </h3>
          <p className="content text-gray-600 mb-6">
            {errorMsg}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 px-6 py-3 bg-linear-to-r from-[#16A0E6] to-[#EC21BB] text-white rounded-lg hover:opacity-90 transition-all shadow-lg hover:shadow-xl font-semibold"
          >
            <RotateCw className="w-5 h-5" />
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-[#16A0E6]/5 via-white to-teal-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-logo-text heading">Franchise Management</h1>
            <p className="text-gray-600 mt-1">Manage franchise requests and update their status</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100 flex items-center gap-4 hover:shadow-lg transition-all min-w-[200px]">
            <div className="p-3 bg-linear-to-br from-[#16A0E6] to-[#6606E4] rounded-lg shadow-sm">
              <Briefcase className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Total Requests</p>
              <p className="text-2xl font-bold text-gray-900">{franchiseRequests?.length || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Full Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Budget
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {franchiseRequests?.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <Briefcase className="w-16 h-16 text-gray-300" />
                        <p className="text-gray-500 text-lg">No requests found</p>
                        <p className="text-gray-400 text-sm">Franchise requests will appear here</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  franchiseRequests?.map((request) => (
                    <tr key={request.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{request.fullname}</div>
                        <div className="text-xs text-gray-500">{request.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">{request.franchise_category}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">{request.investment_budget}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">{request.location_preference}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(request.status)}`}>
                          {formatStatusText(request.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">
                          {new Date(request.createdAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={() => handleViewDetails(request)}
                            className="text-blue-600 hover:text-blue-900 transition-colors p-1 hover:bg-blue-50 rounded"
                            title="View Details"
                          >
                            <Eye size={18} />
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(request)}
                            className="text-green-600 hover:text-green-900 transition-colors p-1 hover:bg-green-50 rounded"
                            title="Update Status"
                            disabled={isUpdating}
                          >
                            <RefreshCw size={18} className={isUpdating ? 'animate-spin' : ''} />
                          </button>
                          <button
                            onClick={() => handleDelete(request.id)}
                            className="text-red-600 hover:text-red-900 transition-colors p-1 hover:bg-red-50 rounded disabled:opacity-50"
                            title="Delete"
                            disabled={deletingId === request.id}
                          >
                            {deletingId === request.id ? (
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
      {showDetailsModal && selectedFranchise && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col animate-scaleIn">
            <div className="bg-linear-to-r from-[#16A0E6] to-[#EC21BB] px-6 py-5 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white uppercase tracking-wide">Request Details</h2>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-white/80 hover:text-white transition-colors text-3xl leading-none"
              >
                ×
              </button>
            </div>
            
            <div className="px-6 py-6 space-y-6 overflow-y-auto">
              {/* User Section */}
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-white rounded-full shadow-sm">
                    <UserIcon className="w-5 h-5 text-[#6606E4]" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block">Submitted By</label>
                    <p className="text-gray-900 font-bold">{selectedFranchise.user?.username || 'Guest'}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail className="w-3.5 h-3.5" />
                    {selectedFranchise.user?.email || selectedFranchise.email}
                  </div>
                  {selectedFranchise.user?.contact && (
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Phone className="w-3.5 h-3.5" />
                      {selectedFranchise.user.contact}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Full Name (In Form)</label>
                  <p className="mt-1 text-gray-900 font-medium">{selectedFranchise.fullname}</p>
                </div>
                
                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Contact (In Form)</label>
                  <p className="mt-1 text-gray-900 font-medium">{selectedFranchise.contact}</p>
                </div>
                
                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Category</label>
                  <p className="mt-1 text-gray-900 font-medium">{selectedFranchise.franchise_category}</p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Budget</label>
                  <p className="mt-1 text-gray-900 font-medium">{selectedFranchise.investment_budget}</p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Preference</label>
                  <p className="mt-1 text-gray-900 font-medium">{selectedFranchise.location_preference}</p>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Experience</label>
                  <p className="mt-1 text-gray-900 font-medium">{selectedFranchise.experience_level}</p>
                </div>
                
                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Status</label>
                  <div className="mt-1">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(selectedFranchise.status)}`}>
                      {formatStatusText(selectedFranchise.status)}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Date</label>
                  <p className="mt-1 text-gray-900 font-medium">{new Date(selectedFranchise.createdAt).toLocaleString()}</p>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Message</label>
                <div className="mt-2 p-4 bg-gray-50 rounded-lg border border-gray-200 text-sm leading-relaxed">
                  <p className="text-gray-900 whitespace-pre-wrap">{selectedFranchise.message}</p>
                </div>
              </div>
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

      {/* Status Update Modal */}
      {showStatusModal && selectedFranchise && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-scaleIn">
            <div className="bg-linear-to-r from-[#EC21BB] to-[#FEC629] px-6 py-5 flex justify-between items-center text-white">
              <h2 className="text-2xl font-bold uppercase tracking-wide">Update Status</h2>
              <button
                onClick={() => setShowStatusModal(false)}
                className="text-white/80 hover:text-white transition-colors text-3xl leading-none"
              >
                ×
              </button>
            </div>
            
            <div className="px-6 py-6 space-y-5">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <label className="text-sm font-semibold text-blue-900 uppercase tracking-wide">Request from</label>
                <p className="mt-1 text-blue-800 font-medium">{selectedFranchise.fullname}</p>
                <p className="text-sm text-blue-600">{selectedFranchise.email}</p>
              </div>
              
              <div>
                <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide block mb-2">Current Status</label>
                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(selectedFranchise.status)}`}>
                  {formatStatusText(selectedFranchise.status)}
                </span>
              </div>
              
              <div>
                <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide block mb-2">New Status</label>
                <CustomDropdown
                  name="status"
                  placeholder="Select status"
                  options={statusOptions}
                  value={statusToUpdate}
                  onChange={handleDropdownChange}
                  isOpen={isDropdownOpen}
                  onToggle={handleDropdownToggle}
                />
              </div>
            </div>
            
            <div className="bg-gray-50 px-6 py-5 flex justify-end gap-3 border-t border-gray-100">
              <button
                onClick={() => setShowStatusModal(false)}
                className="px-6 py-2.5 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all font-semibold"
                disabled={isUpdating}
              >
                Cancel
              </button>
              <button
                onClick={submitStatusUpdate}
                className="px-6 py-2.5 bg-linear-to-r from-[#16A0E6] to-[#EC21BB] text-white rounded-xl hover:opacity-90 transition-all font-semibold flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                disabled={isUpdating || statusToUpdate === selectedFranchise.status}
              >
                {isUpdating ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Updating...
                  </>
                ) : (
                  'Confirm Update'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FranchiseManagementPage;
