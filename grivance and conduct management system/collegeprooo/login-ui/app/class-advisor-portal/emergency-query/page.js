"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ClassAdvisorSidebar from '@/components/ClassAdvisorSidebar';

export default function ClassAdvisorEmergencyQueryPage() {
  const [emergencyQueries, setEmergencyQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [classAdvisorName, setClassAdvisorName] = useState("Class Advisor");
  const [classAdvisorInitial, setClassAdvisorInitial] = useState("CA");
  const router = useRouter();

  const [userId, setUserId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedQueryDescription, setSelectedQueryDescription] = useState("");

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'classAdvisor') {
      setUserId(storedUserId);
      setClassAdvisorName(storedUserName);
      setClassAdvisorInitial(storedUserName.charAt(0).toUpperCase());
    } else {
      router.push('/'); // Redirect to login if no userId or not a classAdvisor is found
    }
  }, [router]);

  useEffect(() => {
    if (userId) {
      fetchEmergencyQueries(userId);
    }
  }, [userId]); // Depend on userId to refetch when it's available

  const fetchEmergencyQueries = async (currentUserId) => {
    try {
      setLoading(true);
      // Assuming an API endpoint to fetch emergency queries for a specific class advisor's students
      console.log(`[ClassAdvisorEmergencyQueryPage] Fetching emergency queries for Class Advisor ID: ${currentUserId}`);
      const response = await fetch(`/api/queries/emergency/class-advisor?classAdvisorId=${currentUserId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.success) {
        setEmergencyQueries(data.data);
        console.log(`[ClassAdvisorEmergencyQueryPage] Fetched ${data.data.length} emergency queries.`);
      } else {
        setError(data.message || "Failed to fetch emergency queries.");
      }
    } catch (e) {
      console.error("Error fetching emergency queries:", e);
      setError("Failed to load emergency queries. Please try again later.");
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

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <p className="text-gray-600">Loading emergency queries...</p>
    </div>
  );
  if (error) return <div className="text-center mt-8 text-red-500">Error: {error}</div>;

  return (
    <div className="flex h-screen bg-gray-50">
      <ClassAdvisorSidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-[#4C9DA8]">Emergency Queries</h1>
          <div className="ml-auto flex items-center space-x-4">
            <div className="flex flex-col items-end">
              <span className="text-xl font-semibold text-[#4C9DA8]">{classAdvisorName}</span>
              <span className="text-md text-gray-600">Class Advisor</span>
            </div>
            <div className="w-12 h-12 bg-[#4C9DA8] rounded-full flex items-center justify-center text-white font-bold text-xl border-2 border-[#ECBE50]">
              {classAdvisorInitial}
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-[#ECBE50]">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6">Emergency Student Queries</h2>

            {emergencyQueries.length === 0 ? (
              <p className="text-gray-600 text-xl text-center py-10">No emergency queries yet.</p>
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
                        Register No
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
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8] rounded-tr-lg">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {emergencyQueries.map((query, index) => (
                      <tr key={query._id || index} className={`transition-colors duration-200 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100`}>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query._id}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.studentId ? query.studentId.name : 'N/A'}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.studentId ? query.studentId.registerNo : 'N/A'}</td>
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
                        <td className="py-4 px-6 text-gray-700 font-medium">{new Date(query.date).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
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
    </div>
  );
}
