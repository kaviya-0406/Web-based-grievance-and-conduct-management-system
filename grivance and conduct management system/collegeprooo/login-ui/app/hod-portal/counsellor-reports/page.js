"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import HodSidebar from '@/components/HodSidebar';
// import Link from 'next/link'; // Not needed if using HodSidebar
// import { FiHome, FiUsers, FiLogOut, FiList } from 'react-icons/fi'; // Icons handled by HodSidebar

export default function CounsellorReportsPage() {
  const router = useRouter();
  const [hodName, setHodName] = useState("HOD");
  const [hodInitial, setHodInitial] = useState("H");
  const [grievances, setGrievances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGrievanceData, setSelectedGrievanceData] = useState({ activity: "", filePath: "" }); // Store both activity and filePath

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'hod') {
      setHodName(storedUserName);
      setHodInitial(storedUserName.charAt(0).toUpperCase());
      fetchGrievances();
    } else {
      router.push('/');
    }
  }, [router]);

  const fetchGrievances = async () => {
    setLoading(true);
    setError(null);
    try {
      console.log("[HOD CounsellorReportsPage] Fetching all grievances...");
      const response = await fetch('/api/hod/grievances'); // New API endpoint

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.success) {
        setGrievances(data.data);
        console.log(`[HOD CounsellorReportsPage] Fetched ${data.data.length} grievances.`);
      } else {
        setError(data.message || "Failed to fetch grievances.");
      }
    } catch (e) {
      console.error("Error fetching grievances:", e);
      setError("Failed to load grievances. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const openModal = (activity, filePath) => {
    setSelectedGrievanceData({ activity, filePath });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedGrievanceData({ activity: "", filePath: "" });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600">Loading counsellor reports...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <HodSidebar />

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-[#4C9DA8]">Counsellor Grievance Reports</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 text-xl font-semibold">Welcome, {hodName}</span>
            <div className="bg-[#4C9DA8] rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-xl border-2 border-[#ECBE50]">
              {hodInitial}
            </div>
          </div>
        </header>

        <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-[#ECBE50]">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6">All Counsellor Uploaded Grievances</h2>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6" role="alert">
                <strong className="font-bold">Error!</strong>
                <span className="block sm:inline"> {error}</span>
              </div>
            )}

            {grievances.length === 0 ? (
              <p className="text-gray-600 text-lg">No grievances to display.</p>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-full bg-white ">
                  <thead>
                    <tr>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Grievance ID
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Student Name
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Register No
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Year
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Category
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Activity
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Uploaded By
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8] rounded-tr-lg">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {grievances.map((grievance, index) => (
                      <tr key={grievance._id} className={`transition-colors duration-200 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100`}>
                        <td className="py-4 px-6 text-gray-700 font-medium">{grievance._id}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{grievance.studentId ? grievance.studentId.name : grievance.name}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{grievance.studentId ? grievance.studentId.registerNo : grievance.regno}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{grievance.year}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{grievance.category}</td>
                        <td className="py-4 px-6 text-gray-700">
                          <button
                            onClick={() => openModal(grievance.activity, grievance.filePath)}
                            className="text-[#4C9DA8] hover:underline font-medium"
                          >
                            View Details
                          </button>
                        </td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{grievance.counsellorId ? grievance.counsellorId.name : 'N/A'}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{new Date(grievance.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Description and File Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-lg w-full m-4">
            <h3 className="text-xl font-bold text-[#4C9DA8] mb-4">Grievance Details</h3>
            <p className="text-gray-700 mb-4"><strong>Activity:</strong> {selectedGrievanceData.activity}</p>
            {selectedGrievanceData.filePath && (
              <div className="mb-6">
                <h4 className="font-bold text-[#4C9DA8] mb-2">Uploaded File:</h4>
                <a
                  href={selectedGrievanceData.filePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-sm transform hover:scale-105"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 13h6m-3-3v6m-9 1V7a2 2 0 012-2h6l2 2h6a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"></path>
                  </svg>
                  View PDF
                </a>
              </div>
            )}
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
