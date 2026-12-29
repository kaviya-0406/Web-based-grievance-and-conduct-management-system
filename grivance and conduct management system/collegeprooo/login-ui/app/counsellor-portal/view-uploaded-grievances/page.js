"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import CounsellorSidebar from '@/components/CounsellorSidebar';

// Reusable Sidebar Component (from upload-student-grievance/page.js)
// The CounsellorSidebar component has been moved to app/components/CounsellorSidebar.jsx

export default function ViewUploadedGrievancesPage() {
  const router = useRouter();
  const [counsellorName, setCounsellorName] = useState("Counsellor");
  const [counsellorInitial, setCounsellorInitial] = useState("C");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [uploadedGrievances, setUploadedGrievances] = useState([]);
  const [showDescriptionModal, setShowDescriptionModal] = useState(false);
  const [selectedGrievanceDescription, setSelectedGrievanceDescription] = useState("");

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'counsellor') {
      setCounsellorName(storedUserName);
      setCounsellorInitial(storedUserName.charAt(0).toUpperCase());
    } else {
      router.push('/'); // Redirect to login if not authenticated
    }
    setLoading(false);
  }, [router]);

  useEffect(() => {
    const fetchUploadedGrievances = async () => {
      const storedCounsellorId = localStorage.getItem('userId');
      if (!storedCounsellorId) {
        setError("Counsellor ID not found. Please log in.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        // This API endpoint needs to be created on the backend
        const response = await fetch(`/api/counsellor/grievances/uploaded?counsellorId=${storedCounsellorId}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        if (data.success) {
          setUploadedGrievances(data.data);
        } else {
          setError(data.message || "Failed to fetch uploaded grievances.");
        }
      } catch (e) {
        console.error("Error fetching uploaded grievances:", e);
        setError("Failed to load uploaded grievances. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchUploadedGrievances();
  }, []);

  if (loading) return <div className="text-center mt-8 text-[#4C9DA8] text-xl">Loading uploaded grievances...</div>;
  if (error) return <div className="text-center mt-8 text-red-500 text-xl">Error: {error}</div>;

  const tbodyContent = uploadedGrievances.length === 0 ? (
    <tr>
      <td colSpan="10" className="py-4 px-6 text-center text-gray-500">
        No grievances uploaded yet.
      </td>
    </tr>
  ) : (
    uploadedGrievances.map((grievance, index) => (
      <tr key={grievance._id || index} className="hover:bg-gray-50 transition-colors duration-200">
        <td className="py-3 px-6 border-b border-gray-200 text-gray-700">{index + 1}</td>
        <td className="py-3 px-6 border-b border-gray-200 text-gray-700">{grievance.name}</td>
        <td className="py-3 px-6 border-b border-gray-200 text-gray-700">{grievance.regno}</td>
        <td className="py-3 px-6 border-b border-gray-200 text-gray-700">{grievance.year}</td>
        <td className="py-3 px-6 border-b border-gray-200 text-gray-700">{grievance.category}</td>
        <td className="py-3 px-6 border-b border-gray-200 text-gray-700">{grievance.activity}</td>
        <td className="py-3 px-6 border-b border-gray-200 text-gray-700">
          <button
            onClick={() => {
              setSelectedGrievanceDescription(grievance.description);
              setShowDescriptionModal(true);
            }}
            className="bg-blue-500 text-white px-3 py-1 rounded-md text-sm font-semibold hover:bg-blue-600 transition duration-200"
          >
            View Details
          </button>
        </td>
        <td className="py-3 px-6 border-b border-gray-200 text-gray-700">
          {grievance.documentPath ? (
            <a
              href={grievance.documentPath}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              View Document
            </a>
          ) : (
            'N/A'
          )}
        </td>
        <td className="py-3 px-6 border-b border-gray-200 text-gray-700">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${grievance.status === 'New' ? 'bg-yellow-100 text-yellow-800' : grievance.status === 'In Progress' ? 'bg-blue-100 text-blue-800' : grievance.status === 'Resolved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
            {grievance.status}
          </span>
        </td>
        <td className="py-3 px-6 border-b border-gray-200 text-gray-700">{new Date(grievance.createdAt).toLocaleDateString()}</td>
      </tr>
    ))
  );

  return (
    <div className="flex h-screen bg-gray-100">
      <CounsellorSidebar />

      <div className="flex-1 flex flex-col p-8">
        <header className="bg-white rounded-lg shadow-md p-6 mb-8 flex justify-between items-center">
          <h1 className="text-[#4C9DA8] text-3xl font-bold">Uploaded Grievances</h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-[#4C9DA8] rounded-full flex items-center justify-center text-white font-bold text-lg border-2 border-[#ECBE50]">
                {counsellorInitial}
              </div>
              <span className="text-xl font-semibold text-[#4C9DA8]">{counsellorName}</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <h2 className="text-[#4C9DA8] text-3xl font-extrabold mb-8">Your Uploaded Grievances</h2>

          <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-[#4C9DA8]">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Grievance No
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Student Name
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Reg No
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Year
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Category
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Activity
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Description
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Document
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Status
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">
                      Date
                    </th>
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
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg text-center border-2 border-[#ECBE50]">
              <h3 className="text-3xl font-bold text-[#4C9DA8] mb-6">Grievance Description</h3>
              <div className="text-gray-800 text-left space-y-4 mb-8">
                <p className="text-lg"><span className="font-bold text-[#4C9DA8]">Description:</span> {selectedGrievanceDescription}</p>
              </div>
              <button
                onClick={() => setShowDescriptionModal(false)}
                className="bg-[#4C9DA8] text-white px-8 py-3 rounded-full font-bold shadow-md hover:bg-opacity-90 transition transform hover:scale-105"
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
