"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import HodSidebar from '@/components/HodSidebar'; // Import the new HodSidebar component
// import Link from 'next/link'; // No longer needed for sidebar links
// import { FiHome, FiUsers, FiLogOut, FiFileText } from 'react-icons/fi'; // Icons moved to HodSidebar

export default function StudentQueriesPage() {
  const router = useRouter();
  const [hodName, setHodName] = useState("HOD");
  const [hodInitial, setHodInitial] = useState("H");
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('all'); // Default to showing all queries
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedQueryDescription, setSelectedQueryDescription] = useState("");

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'hod') {
      setHodName(storedUserName);
      setHodInitial(storedUserName.charAt(0).toUpperCase());
      fetchQueries(activeTab);
    } else {
      router.push('/');
    }
  }, [router, activeTab]);

  const fetchQueries = async (statusFilter) => {
    setLoading(true);
    setError(null);
    try {
      let endpoint = '';
      if (statusFilter === 'pending') {
        endpoint = `/api/hod/queries/student?status=pending`;
      } else if (statusFilter === 'in-progress') {
        endpoint = `/api/hod/queries/student?status=in-progress`;
      } else if (statusFilter === 'resolved') {
        endpoint = `/api/hod/queries/student?status=resolved`;
      } else {
        endpoint = `/api/hod/queries/student`; // Fetch all queries
      }
      console.log(`[HOD StudentQueriesPage] Fetching queries from: ${endpoint}`);
      const response = await fetch(endpoint);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.success) {
        setQueries(data.data);
        console.log(`[HOD StudentQueriesPage] Fetched ${data.data.length} queries for status ${statusFilter}.`);
      } else {
        setError(data.message || "Failed to fetch student queries.");
      }
    } catch (e) {
      console.error("Error fetching student queries:", e);
      setError("Failed to load student queries. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateQueryStatus = async (queryId, newStatus) => {
    if (!window.confirm(`Are you sure you want to mark this query as '${newStatus}'?`)) {
      return;
    }

    try {
      const response = await fetch('/api/query/update-status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ queryId, status: newStatus }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        alert(`Query status updated to '${newStatus}' successfully.`);
        fetchQueries(activeTab); // Refresh the list
      } else {
        setError(data.message || 'Failed to update query status.');
      }
    } catch (e) {
      console.error('Error updating query status:', e);
      setError('Failed to update query status. Please try again later.');
    }
  };

  const openModal = (description) => {
    setSelectedQueryDescription(description);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedQueryDescription("");
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600">Loading student queries...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <HodSidebar />

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-[#4C9DA8]">Student Queries</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 text-xl font-semibold">Welcome, {hodName}</span>
            <div className="bg-[#4C9DA8] rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-xl border-2 border-[#ECBE50]">
              {hodInitial}
            </div>
          </div>
        </header>

        <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-[#ECBE50]">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6">All Student Queries</h2>

            {/* Filter Tabs */}
            <div className="flex space-x-6 mb-8">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-8 py-3 rounded-xl text-lg font-bold transition-all duration-300 shadow-md
                  ${activeTab === 'all' ? 'bg-[#ECBE50] text-[#4C9DA8] scale-105' : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105'}`}
              >
                All Queries
              </button>
              <button
                onClick={() => setActiveTab('pending')}
                className={`px-8 py-3 rounded-xl text-lg font-bold transition-all duration-300 shadow-md
                  ${activeTab === 'pending' ? 'bg-yellow-500 text-white scale-105' : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105'}`}
              >
                Pending
              </button>
              <button
                onClick={() => setActiveTab('in-progress')}
                className={`px-8 py-3 rounded-xl text-lg font-bold transition-all duration-300 shadow-md
                  ${activeTab === 'in-progress' ? 'bg-blue-500 text-white scale-105' : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105'}`}
              >
                In Progress
              </button>
              <button
                onClick={() => setActiveTab('resolved')}
                className={`px-8 py-3 rounded-xl text-lg font-bold transition-all duration-300 shadow-md
                  ${activeTab === 'resolved' ? 'bg-green-500 text-white scale-105' : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105'}`}
              >
                Resolved
              </button>
            </div>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6" role="alert">
                <strong className="font-bold">Error!</strong>
                <span className="block sm:inline"> {error}</span>
              </div>
            )}

            {queries.length === 0 ? (
              <p className="text-gray-600 text-lg">No {activeTab} queries to display.</p>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-full bg-white ">
                  <thead>
                    <tr>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Query ID
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Student Name
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Email ID
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Category
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Title
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Description
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Date
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8] rounded-tr-lg">
                        Status
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {queries.map((query, index) => (
                      <tr key={query._id} className={`transition-colors duration-200 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100`}>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query._id}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.studentId ? query.studentId.name : 'N/A'}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.studentId ? query.studentId.email : 'N/A'}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.category}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.title}</td>
                        <td className="py-4 px-6 text-gray-700">
                          <button
                            onClick={() => openModal(query.description)}
                            className="text-[#4C9DA8] hover:underline font-medium"
                          >
                            View Details
                          </button>
                        </td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{new Date(query.createdAt).toLocaleDateString()}</td>
                        <td className="py-4 px-6">
                          <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(query.status)}`}>
                            {query.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-left">
                          {query.status === 'pending' && (
                            <div className="flex flex-col space-y-2">
                              <button
                                onClick={() => handleUpdateQueryStatus(query._id, 'in-progress')}
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition shadow-sm transform hover:scale-105"
                              >
                                Mark In Progress
                              </button>
                              <button
                                onClick={() => handleUpdateQueryStatus(query._id, 'resolved')}
                                className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition shadow-sm transform hover:scale-105"
                              >
                                Resolve
                              </button>
                            </div>
                          )}
                          {query.status === 'in-progress' && (
                            <button
                              onClick={() => handleUpdateQueryStatus(query._id, 'resolved')}
                              className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition shadow-sm transform hover:scale-105"
                            >
                              Resolve
                            </button>
                          )}
                          {query.status === 'resolved' && (
                            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-green-500 text-white shadow-sm">
                              <svg className="-ml-1 mr-2 h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              Resolved
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Description Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-lg w-full m-4">
            <h3 className="text-xl font-bold text-[#4C9DA8] mb-4">Query Description</h3>
            <p className="text-gray-700 mb-6">{selectedQueryDescription}</p>
            <button
              onClick={closeModal}
              className="bg-[#4C9DA8] text-white px-5 py-2 rounded-lg font-semibold hover:bg-[#397a82] transition shadow-md"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
