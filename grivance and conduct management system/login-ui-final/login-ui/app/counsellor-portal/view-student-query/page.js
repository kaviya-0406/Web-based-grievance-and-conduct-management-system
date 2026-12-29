"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import CounsellorSidebar from '@/components/CounsellorSidebar';

// Reusable Sidebar Component
// The CounsellorSidebar component has been moved to app/components/CounsellorSidebar.jsx

export default function ViewStudentQueryPage() {
  const router = useRouter();
  const [counsellorName, setCounsellorName] = useState("Counsellor");
  const [counsellorInitial, setCounsellorInitial] = useState("C");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [studentQueries, setStudentQueries] = useState([]);
  const [showDescriptionModal, setShowDescriptionModal] = useState(false);
  const [selectedQueryDescription, setSelectedQueryDescription] = useState("");

  // Temporarily disable authentication for submission
  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'counsellor') {
      // setCounsellorId(storedUserId); // Will be set once API is ready
      setCounsellorName(storedUserName);
      setCounsellorInitial(storedUserName.charAt(0).toUpperCase());
    } else {
      router.push('/'); // Redirect to login if not authenticated
    }
    // setLoading(false); // For now, just set loading to false since auth is disabled
  }, [router]);

  // Fetch queries
  useEffect(() => {
    const fetchQueries = async () => {
      try {
        setLoading(true);
        const response = await fetch("/api/counsellor/queries/student"); // Call the new API endpoint
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        if (data.success) {
          setStudentQueries(data.data);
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
    fetchQueries();
  }, []);

  const handleUpdateQueryStatus = async (queryId, newStatus) => {
    try {
      const response = await fetch('/api/query/update-status', { // This API needs to be created
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ queryId, status: newStatus }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        alert('Query status updated successfully!');
        fetchQueries(); // Refresh queries
      } else {
        alert(data.message || 'Failed to update query status.');
      }
    } catch (error) {
      console.error('Error updating query status:', error);
      alert('Error updating query status.');
    }
  };

  if (loading) return <div className="text-center mt-8 text-[#4C9DA8] text-xl">Loading student queries...</div>;
  if (error) return <div className="text-center mt-8 text-red-500 text-xl">Error: {error}</div>;

  const tbodyContent = studentQueries.length === 0 ? (
    <tr>
      <td colSpan="8" className="py-4 px-5 text-center text-gray-500 border-b border-gray-200">
        No student queries found.
      </td>
    </tr>
  ) : (
    studentQueries.map((query, index) => (
      <tr key={query._id} className="hover:bg-gray-50 transition-colors duration-200">
        <td className="py-3 px-5 border-b border-gray-200 text-gray-700">{index + 1}</td>
        <td className="py-3 px-5 border-b border-gray-200 text-gray-700">{query.studentId ? query.studentId.name : 'N/A'}</td>
        <td className="py-3 px-5 border-b border-gray-200 text-gray-700">{query.studentId ? query.studentId.email : 'N/A'}</td>
        <td className="py-3 px-6 border-b border-gray-200 text-gray-700">{query.category}</td>
        <td className="py-3 px-6 border-b border-gray-200 text-gray-700">{query.title}</td>
        <td className="py-3 px-6 border-b border-gray-200 text-gray-700">
          <button
            onClick={() => {
              setSelectedQueryDescription(query.description);
              setShowDescriptionModal(true);
            }}
            className="bg-blue-500 text-white px-3 py-1 rounded-md text-sm font-semibold hover:bg-blue-600 transition duration-200"
          >
            View Details
          </button>
        </td>
        <td className="py-3 px-6 border-b border-gray-200 text-gray-700">{new Date(query.date).toLocaleDateString()}</td>
        <td className="py-3 px-6 border-b border-gray-200 text-gray-700">
          <div className="flex space-x-2">
            {query.status === 'Pending' && (
              <button
                onClick={() => handleUpdateQueryStatus(query._id, 'In Progress')}
                className="bg-blue-500 text-white px-3 py-1 rounded-md text-sm font-semibold hover:bg-blue-600 transition"
              >
                Mark In Progress
              </button>
            )}
            {query.status === 'In Progress' && (
              <button
                onClick={() => handleUpdateQueryStatus(query._id, 'Resolved')}
                className="bg-green-500 text-white px-3 py-1 rounded-md text-sm font-semibold hover:bg-green-600 transition"
              >
                Resolve
              </button>
            )}
          </div>
        </td>
      </tr>
    ))
  );

  return (
    <div className="min-h-screen flex bg-gray-100">
      <CounsellorSidebar />

      <div className="flex-1 flex flex-col p-8">
        <header className="bg-white rounded-lg shadow-md p-6 mb-8 flex justify-between items-center">
          <h1 className="text-[#4C9DA8] text-3xl font-bold">View Student Queries</h1>
          <div className="flex items-center space-x-4">
            <div className="flex flex-col items-end">
              <span className="text-xl font-semibold text-[#4C9DA8]">{counsellorName}</span>
            </div>
            <div className="w-12 h-12 bg-[#4C9DA8] rounded-full flex items-center justify-center text-white font-bold text-lg border-2 border-[#ECBE50]">
              {counsellorInitial}
            </div>
          </div>
        </header>

        <main className="flex-1">
          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
            <h2 className="text-[#4C9DA8] text-2xl font-bold mb-6">All Student Queries</h2>

            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-[#4C9DA8]">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Query ID
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Student Name
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Email ID
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Category
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Title
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Description
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Date
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {tbodyContent}
                </tbody>
              </table>
            </div>
          </div>
        </main>

        {showDescriptionModal && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex justify-center items-center z-50">
            <div className="bg-white p-8 rounded-lg shadow-xl max-w-lg mx-auto">
              <h3 className="text-2xl font-bold text-[#4C9DA8] mb-4">Query Description</h3>
              <p className="text-gray-700 whitespace-pre-line mb-6">{selectedQueryDescription}</p>
              <button
                onClick={() => setShowDescriptionModal(false)}
                className="bg-[#4C9DA8] text-white px-5 py-2 rounded-md text-lg font-semibold hover:bg-[#397a82] transition duration-200"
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
