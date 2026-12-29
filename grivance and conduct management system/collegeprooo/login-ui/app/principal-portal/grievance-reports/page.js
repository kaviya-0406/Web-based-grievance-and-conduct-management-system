"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PrincipalSidebar from '@/components/PrincipalSidebar';

export default function PrincipalGrievanceReportsPage() {
  const router = useRouter();
  const [principalName, setPrincipalName] = useState("Principal");
  const [principalInitial, setPrincipalInitial] = useState("P");
  const [grievances, setGrievances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGrievanceDescription, setSelectedGrievanceDescription] = useState("");
  const [selectedGrievanceDocumentPath, setSelectedGrievanceDocumentPath] = useState("");
  const [departments, setDepartments] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState('All');

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'principal') {
      setPrincipalName(storedUserName);
      setPrincipalInitial(storedUserName.charAt(0).toUpperCase());
      fetchDepartments();
      fetchGrievances(selectedDepartment);
    } else {
      router.push('/'); // Redirect to login if not authenticated
    }
  }, [router]);

  useEffect(() => {
    if (principalName !== 'Principal') { // Only fetch if principal name is set, indicating authenticated
        fetchGrievances(selectedDepartment);
    }
  }, [selectedDepartment, principalName]);

  const fetchDepartments = async () => {
    try {
      const response = await fetch('/api/departments');
      const data = await response.json();
      if (data.success) {
        setDepartments(['All', ...data.data]);
      } else {
        console.error("Failed to fetch departments:", data.message);
      }
    } catch (e) {
      console.error("Error fetching departments:", e);
    }
  };

  const fetchGrievances = async (department) => {
    setLoading(true);
    setError(null);
    try {
      console.log(`[PrincipalGrievanceReportsPage] Fetching grievances for department: ${department}`);
      const response = await fetch(`/api/principal/grievances?department=${department}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.success) {
        setGrievances(data.data);
        console.log(`[PrincipalGrievanceReportsPage] Fetched ${data.data.length} grievances.`);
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

  const openModal = (description, documentPath) => {
    setSelectedGrievanceDescription(description);
    setSelectedGrievanceDocumentPath(documentPath);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedGrievanceDescription("");
    setSelectedGrievanceDocumentPath("");
  };

  const handleDepartmentChange = (e) => {
    setSelectedDepartment(e.target.value);
  };

  const handleDownloadDocument = (documentPath) => {
    // Assuming documentPath is relative to the public/uploads folder
    const fullPath = `/uploads/${documentPath.split('/').pop()}`;
    window.open(fullPath, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600">Loading grievance reports...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <PrincipalSidebar />

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-[#4C9DA8]">Grievance Reports</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 text-xl font-semibold">Welcome, {principalName}</span>
            <div className="bg-[#4C9DA8] rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-xl border-2 border-[#ECBE50]">
              {principalInitial}
            </div>
          </div>
        </header>

        <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-[#ECBE50]">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6">Student Grievance Reports</h2>

            {/* Department Filter */}
            <div className="mb-6">
              <label htmlFor="departmentFilter" className="block text-sm font-semibold text-[#4C9DA8] mb-2">Filter by Department:</label>
              <select
                id="departmentFilter"
                value={selectedDepartment}
                onChange={handleDepartmentChange}
                className="w-full md:w-1/3 px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#ECBE50]"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6" role="alert">
                <strong className="font-bold">Error!</strong>
                <span className="block sm:inline"> {error}</span>
              </div>
            )}

            {grievances.length === 0 ? (
              <p className="text-gray-600 text-xl text-center py-10">No grievance reports to display.</p>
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
                        Student Register No
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Student Department
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Counsellor Name
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Title
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Description
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Document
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
                        <td className="py-4 px-6 text-gray-700 font-medium">{grievance.studentId ? grievance.studentId.name : 'N/A'}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{grievance.studentId ? grievance.studentId.registerNo : 'N/A'}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{grievance.studentId ? grievance.studentId.department : 'N/A'}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{grievance.counsellorId ? grievance.counsellorId.name : 'N/A'}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{grievance.title}</td>
                        <td className="py-4 px-6 text-gray-700">
                          <button
                            onClick={() => openModal(grievance.description, grievance.documentPath)}
                            className="text-[#4C9DA8] hover:underline font-medium"
                          >
                            View Details
                          </button>
                        </td>
                        <td className="py-4 px-6 text-gray-700">
                          {grievance.documentPath ? (
                            <button
                              onClick={() => handleDownloadDocument(grievance.documentPath)}
                              className="text-blue-600 hover:underline font-medium"
                            >
                              Download PDF
                            </button>
                          ) : (
                            <span>N/A</span>
                          )}
                        </td>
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

      {/* Description Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-lg w-full m-4">
            <h3 className="text-xl font-bold text-[#4C9DA8] mb-4">Grievance Details</h3>
            <p className="text-gray-700 mb-6">{selectedGrievanceDescription}</p>
            {selectedGrievanceDocumentPath && (
                <button
                  onClick={() => handleDownloadDocument(selectedGrievanceDocumentPath)}
                  className="bg-blue-500 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-600 transition shadow-md mr-4"
                >
                  Download Document
                </button>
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
