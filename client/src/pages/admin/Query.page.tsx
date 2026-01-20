import { useState } from 'react';
import toast from 'react-hot-toast';
import { useGetAllQueriesQuery, useDeleteQueryMutation, useUpdateQueryStatusMutation } from '@/redux/api/Query.api';
import { Trash2, Eye, RefreshCw, Loader2, AlertCircle, RotateCw, HelpCircle } from 'lucide-react';
import CustomDropdown from '@/components/user/common/CustomDropdown';
import DeleteConfirmationModal from '@/components/admin/common/DeleteModal';

interface QueryData {
  id: number;
  fullname: string;
  businessname: string;
  email: string;
  contact: string;
  message: string;
  status: 'under_review' | 'reviewed';
  createdAt: string;
  updatedAt: string;
}

const QueryManagementPage = () => {
  const { data: response, isLoading, error } = useGetAllQueriesQuery();
  
  // The response is directly the array, not wrapped in a data property
  const queries = (Array.isArray(response) ? response : []) as QueryData[];
  
  const [deleteQuery] = useDeleteQueryMutation();
  const [updateQueryStatus, { isLoading: isUpdating }] = useUpdateQueryStatusMutation();
  
  const [selectedQuery, setSelectedQuery] = useState<QueryData | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [statusToUpdate, setStatusToUpdate] = useState('');
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
const [showDeleteModal, setShowDeleteModal] = useState(false);
const [queryToDelete, setQueryToDelete] = useState<number | null>(null);

  const statusOptions = ['under_review', 'reviewed'];
const handleDelete = (id: number) => {
  setQueryToDelete(id);
  setShowDeleteModal(true);
};

const confirmDelete = async () => {
  if (!queryToDelete) return;

  setDeletingId(queryToDelete);
  try {
    await deleteQuery(queryToDelete).unwrap();
    setShowDeleteModal(false);
    setQueryToDelete(null);
  } catch (err: any) {
  } finally {
    setDeletingId(null);
  }
};


  const handleViewDetails = (query: QueryData) => {
    setSelectedQuery(query);
    setShowDetailsModal(true);
  };

  const handleUpdateStatus = (query: QueryData) => {
    setSelectedQuery(query);
    setStatusToUpdate(query.status);
    setShowStatusModal(true);
    setIsDropdownOpen(false);
  };

  const handleDropdownChange = (_name: string, value: string) => {
    setStatusToUpdate(value);
  };

  const handleDropdownToggle = (_name: string) => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const submitStatusUpdate = async () => {
    if (!selectedQuery) return;
    
    if (statusToUpdate === selectedQuery.status) {
      toast.error('Please select a different status');
      return;
    }

    try {
      await updateQueryStatus({ 
        id: selectedQuery.id, 
        status: statusToUpdate as 'under_review' | 'reviewed'
      }).unwrap();
      
      // toast already handled by axiosBaseQuery
      setShowStatusModal(false);
      setSelectedQuery(null);
    } catch (err: any) {
      // toast already handled by axiosBaseQuery
    }
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      reviewed: 'bg-green-100 text-green-800 border border-green-200',
      under_review: 'bg-yellow-100 text-yellow-800 border border-yellow-200'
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
            Loading queries...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    const errorMsg = (error as any)?.data?.message || (error as any)?.message || "We couldn't load the queries. Please try again.";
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
            <h1 className="text-3xl font-bold text-logo-text heading">Query Management</h1>
            <p className="text-gray-600 mt-1">Manage customer queries and update their status</p>
          </div>
          
          <div className="bg-white rounded-xl shadow-md p-4 border border-gray-100 flex items-center gap-4 hover:shadow-lg transition-all min-w-[200px]">
            <div className="p-3 bg-linear-to-br from-[#16A0E6] to-[#6606E4] rounded-lg shadow-sm">
              <HelpCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Total Queries</p>
              <p className="text-2xl font-bold text-gray-900">{queries?.length || 0}</p>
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
                    Business Name
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Contact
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
                {queries?.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center gap-2">
                        <svg className="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                        <p className="text-gray-500 text-lg">No queries found</p>
                        <p className="text-gray-400 text-sm">Customer queries will appear here</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  queries?.map((query) => (
                    <tr key={query.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 max-w-100 whitespace-normal break-all">
  <div className="text-sm font-medium text-gray-900">
    {query.fullname}
  </div>
</td>
                       <td className="px-6 py-4 max-w-100 whitespace-normal break-all">
                        <div className="text-sm text-gray-600">{query.businessname || '-'}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">{query.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">{query.contact}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(query.status)}`}>
                          {formatStatusText(query.status)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-600">
                          {new Date(query.createdAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex justify-center gap-3">
                          <button
                            onClick={() => handleViewDetails(query)}
                            className="text-blue-600 hover:text-blue-900 transition-colors p-1 hover:bg-blue-50 rounded"
                            title="View Details"
                          >
                            <Eye size={18} />
                          </button>
                          <button
                            onClick={() => handleUpdateStatus(query)}
                            className="text-green-600 hover:text-green-900 transition-colors p-1 hover:bg-green-50 rounded"
                            title="Update Status"
                            disabled={isUpdating}
                          >
                            <RefreshCw size={18} className={isUpdating ? 'animate-spin' : ''} />
                          </button>
                          <button
                            onClick={() => handleDelete(query.id)}
                            className="text-red-600 hover:text-red-900 transition-colors p-1 hover:bg-red-50 rounded disabled:opacity-50"
                            title="Delete"
                            disabled={deletingId === query.id}
                          >
                            {deletingId === query.id ? (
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
      {showDetailsModal && selectedQuery && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col animate-scaleIn">
            <div className="bg-linear-to-r from-[#16A0E6] to-[#EC21BB] px-6 py-5 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white uppercase tracking-wide">Query Details</h2>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-white/80 hover:text-white transition-colors text-3xl leading-none"
              >
                ×
              </button>
            </div>
            
            <div className="px-6 py-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Full Name</label>
                  <p className="mt-1 text-gray-900 font-medium">{selectedQuery.fullname}</p>
                </div>
                
                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Business Name</label>
                  <p className="mt-1 text-gray-900 font-medium">{selectedQuery.businessname || '-'}</p>
                </div>
                
                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Email</label>
                  <p className="mt-1 text-gray-900 font-medium">{selectedQuery.email}</p>
                </div>
                
                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Contact</label>
                  <p className="mt-1 text-gray-900 font-medium">{selectedQuery.contact}</p>
                </div>
                
                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Status</label>
                  <div className="mt-1">
                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(selectedQuery.status)}`}>
                      {formatStatusText(selectedQuery.status)}
                    </span>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Created At</label>
                  <p className="mt-1 text-gray-900 font-medium">{new Date(selectedQuery.createdAt).toLocaleString()}</p>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Message</label>
                <div className="mt-2 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="text-gray-900 whitespace-pre-wrap">{selectedQuery.message}</p>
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
      {showStatusModal && selectedQuery && (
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
                <label className="text-sm font-semibold text-blue-900 uppercase tracking-wide">Query from</label>
                <p className="mt-1 text-blue-800 font-medium">{selectedQuery.fullname}</p>
                <p className="text-sm text-blue-600">{selectedQuery.email}</p>
              </div>
              
              <div>
                <label className="text-sm font-semibold text-gray-700 uppercase tracking-wide block mb-2">Current Status</label>
                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(selectedQuery.status)}`}>
                  {formatStatusText(selectedQuery.status)}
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
                disabled={isUpdating || statusToUpdate === selectedQuery.status}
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
      <DeleteConfirmationModal
  isOpen={showDeleteModal}
  title="Delete Query"
  description="Are you sure you want to delete this query? This action cannot be undone."
  isLoading={deletingId === queryToDelete}
  onCancel={() => {
    setShowDeleteModal(false);
    setQueryToDelete(null);
  }}
  onConfirm={confirmDelete}
/>

    </div>
    
  );
};

export default QueryManagementPage;