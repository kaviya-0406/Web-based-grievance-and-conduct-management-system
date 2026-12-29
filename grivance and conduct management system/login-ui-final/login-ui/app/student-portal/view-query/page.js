"use client";

import { useState, useEffect } from "react";
// import Link from "next/link"; // No longer needed as sidebar is a component
import { useRouter } from "next/navigation";
import StudentSidebar from '@/components/StudentSidebar';

export default function ViewQueryPage() {
  const [queries, setQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedQuery, setSelectedQuery] = useState(null);
  const router = useRouter();

  const [userId, setUserId] = useState(null);
  const [studentName, setStudentName] = useState("Student");
  const [studentInitial, setStudentInitial] = useState("S");

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'student') {
      setUserId(storedUserId);
      setStudentName(storedUserName);
      setStudentInitial(storedUserName.charAt(0).toUpperCase());
      fetchQueries(storedUserId);
    } else {
      router.push('/'); // Redirect to login if no userId or not a student is found
    }
  }, [router]);

  const fetchQueries = async (currentStudentId) => {
    try {
      setLoading(true);
      console.log(`[StudentViewQueryPage] Fetching queries for student ID: ${currentStudentId}`);
      const response = await fetch(`/api/queries/student?studentId=${currentStudentId}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.success) {
        setQueries(data.data);
        console.log(`[StudentViewQueryPage] Fetched ${data.data.length} queries.`);
      } else {
        setError(data.message || "Failed to fetch queries.");
      }
    } catch (e) {
      console.error("Error fetching queries:", e);
      setError("Failed to load queries. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600">Loading queries...</p>
      </div>
    );
  }

  if (error) {
    return <div className="text-center mt-8 text-red-500">Error: {error}</div>;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <StudentSidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-[#4C9DA8]">Your Queries</h1>
          <div className="ml-auto flex items-center space-x-4">
            <div className="flex flex-col items-end">
              <span className="text-xl font-semibold text-[#4C9DA8]">{studentName}</span>
              <span className="text-md text-gray-600">Student</span>
            </div>
            <div className="w-12 h-12 bg-[#4C9DA8] rounded-full flex items-center justify-center text-white font-bold text-xl border-2 border-[#ECBE50]">
              {studentInitial}
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-[#ECBE50]">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6">Your Recent Queries</h2>

            {queries.length === 0 ? (
              <p className="text-gray-600 text-xl text-center py-10">No queries found.</p>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-full bg-white ">
                  <thead>
                    <tr>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Query ID
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Title of the Query
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Category
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Status
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Date
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8] rounded-tr-lg">
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {queries.map((query, index) => (
                      <tr key={query._id || index} className={`transition-colors duration-200 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100`}>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query._id}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.title}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.category}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${query.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : query.status === 'in-progress' ? 'bg-blue-100 text-blue-800' : query.status === 'resolved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {query.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{new Date(query.createdAt).toLocaleDateString()}</td>
                        <td className="py-4 px-6 text-gray-700">
                          <button
                            onClick={() => { setShowDetailsModal(true); setSelectedQuery(query); }}
                            className="bg-[#ECBE50] text-[#4C9DA8] px-5 py-2 rounded-full text-sm font-semibold hover:bg-opacity-90 transition transform hover:scale-105 shadow-md"
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>
      {showDetailsModal && selectedQuery && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg text-center border-2 border-[#ECBE50]">
            <h3 className="text-3xl font-bold text-[#4C9DA8] mb-6">Query Details</h3>
            <div className="text-gray-800 text-left space-y-4 mb-8">
              <p className="text-lg"><span className="font-bold text-[#4C9DA8]">Query ID:</span> {selectedQuery._id}</p>
              <p className="text-lg"><span className="font-bold text-[#4C9DA8]">Title:</span> {selectedQuery.title}</p>
              <p className="text-lg"><span className="font-bold text-[#4C9DA8]">Category:</span> {selectedQuery.category}</p>
              <p className="text-lg"><span className="font-bold text-[#4C9DA8]">Description:</span> {selectedQuery.description}</p>
              <p className="text-lg"><span className="font-bold text-[#4C9DA8]">Status:</span> 
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${selectedQuery.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : selectedQuery.status === 'in-progress' ? 'bg-blue-100 text-blue-800' : selectedQuery.status === 'resolved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  {selectedQuery.status}
                </span>
              </p>
              <p className="text-lg"><span className="font-bold text-[#4C9DA8]">Date:</span> {new Date(selectedQuery.createdAt).toLocaleDateString()}</p>
            </div>
            <button
              onClick={() => setShowDetailsModal(false)}
              className="bg-[#4C9DA8] text-white px-8 py-3 rounded-full font-bold shadow-md hover:bg-opacity-90 transition transform hover:scale-105"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
