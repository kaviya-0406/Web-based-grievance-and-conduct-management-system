"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import HodSidebar from '@/components/HodSidebar'; // Use the shared sidebar component
// import Link from 'next/link'; // Removed as not directly used in this view
// import { FiHome, FiUsers, FiLogOut, FiList } from 'react-icons/fi'; // Icons moved to HodSidebar

export default function UnsolvedQueriesPage() {
  const router = useRouter();
  const [hodName, setHodName] = useState("HOD");
  const [hodInitial, setHodInitial] = useState("H");
  const [unsolvedQueries, setUnsolvedQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedQueryDescription, setSelectedQueryDescription] = useState("");

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'hod') {
      setHodName(storedUserName);
      setHodInitial(storedUserName.charAt(0).toUpperCase());
      fetchUnsolvedQueries();
    } else {
      router.push('/');
    }
  }, [router]);

  const fetchUnsolvedQueries = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log("[HOD UnsolvedQueriesPage] Fetching unsolved queries...");
      const response = await fetch('/api/queries/emergency/hod'); // Reusing the HOD emergency query API

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.success) {
        // Filter for queries that are not resolved
        const filteredQueries = data.data.filter(
          (query) => query.status !== 'Resolved'
        );
        setUnsolvedQueries(filteredQueries);
        console.log(`[HOD UnsolvedQueriesPage] Fetched ${filteredQueries.length} unsolved queries.`);
      } else {
        setError(data.message || "Failed to fetch unsolved queries.");
      }
    } catch (e) {
      console.error("Error fetching unsolved queries:", e);
      setError("Failed to load unsolved queries. Please try again later.");
    } finally {
      setLoading(false);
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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600">Loading unsolved queries...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <HodSidebar />

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-[#4C9DA8]">Unsolved Queries</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 text-xl font-semibold">Welcome, {hodName}</span>
            <div className="bg-[#4C9DA8] rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-xl border-2 border-[#ECBE50]">
              {hodInitial}
            </div>
          </div>
        </header>

        <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-[#ECBE50]">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6">Pending & Escalated Queries</h2>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6" role="alert">
                <strong className="font-bold">Error!</strong>
                <span className="block sm:inline"> {error}</span>
              </div>
            )}

            {unsolvedQueries.length === 0 ? (
              <p className="text-gray-600 text-xl text-center py-10">No unsolved queries yet.</p>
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
                        Category
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Title
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Description
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Status
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8] rounded-tr-lg">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {unsolvedQueries.map((query, index) => (
                      <tr key={query._id} className={`transition-colors duration-200 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100`}>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query._id}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.studentId ? query.studentId.name : 'N/A'}</td>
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
                        <td className="py-4 px-6 text-orange-500 font-semibold">{query.status}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{new Date(query.date).toLocaleDateString()}</td>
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
