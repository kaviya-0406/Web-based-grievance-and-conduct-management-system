"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PrincipalSidebar from '@/components/PrincipalSidebar';

export default function PrincipalUnsolvedQueriesPage() {
  const router = useRouter();
  const [principalName, setPrincipalName] = useState("Principal");
  const [principalInitial, setPrincipalInitial] = useState("P");
  const [unsolvedQueries, setUnsolvedQueries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedQueryDescription, setSelectedQueryDescription] = useState("");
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
      fetchUnsolvedQueries(selectedDepartment);
    } else {
      router.push('/'); // Redirect to login if not authenticated
    }
  }, [router]);

  useEffect(() => {
    if (principalName !== 'Principal') { // Only fetch if principal name is set, indicating authenticated
        fetchUnsolvedQueries(selectedDepartment);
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

  const fetchUnsolvedQueries = async (department) => {
    setLoading(true);
    setError(null);
    try {
      console.log(`[PrincipalUnsolvedQueriesPage] Fetching unsolved queries for department: ${department}`);
      const response = await fetch(`/api/principal/unsolved-queries?department=${department}`);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.success) {
        setUnsolvedQueries(data.data);
        console.log(`[PrincipalUnsolvedQueriesPage] Fetched ${data.data.length} unsolved queries.`);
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

  const handleDepartmentChange = (e) => {
    setSelectedDepartment(e.target.value);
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
      <PrincipalSidebar />

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-[#4C9DA8]">Unsolved Queries</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 text-xl font-semibold">Welcome, {principalName}</span>
            <div className="bg-[#4C9DA8] rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-xl border-2 border-[#ECBE50]">
              {principalInitial}
            </div>
          </div>
        </header>

        <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-[#ECBE50]">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6">Unsolved Student Queries</h2>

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
                        Register No
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Department
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Category
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Title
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
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.studentId ? query.studentId.registerNo : 'N/A'}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.studentId ? query.studentId.department : 'N/A'}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.category}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.title}</td>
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
