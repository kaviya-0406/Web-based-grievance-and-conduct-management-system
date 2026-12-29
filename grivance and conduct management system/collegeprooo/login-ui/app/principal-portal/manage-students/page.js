"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PrincipalSidebar from '@/components/PrincipalSidebar';
import emailjs from '@emailjs/browser';

export default function PrincipalManageStudentsPage() {
  const router = useRouter();
  const [principalName, setPrincipalName] = useState("Principal");
  const [principalInitial, setPrincipalInitial] = useState("P");
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [activeTab, setActiveTab] = useState('pending'); // 'all', 'approved', 'pending'

  useEffect(() => {
    // Initialize EmailJS only on client side (if needed)
    if (typeof window !== 'undefined' && process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY) {
      emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY);
    }
  }, []);

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'principal') {
      setPrincipalName(storedUserName);
      setPrincipalInitial(storedUserName.charAt(0).toUpperCase());
      fetchDepartments();
    } else {
      router.push('/'); // Redirect to login if not authenticated
    }
  }, [router]);

  useEffect(() => {
    if (principalName !== 'Principal') { // Only fetch if principal name is set, indicating authenticated
        fetchStudents(selectedDepartment, activeTab);
    }
  }, [selectedDepartment, activeTab, principalName]);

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

  const fetchStudents = async (department, status) => {
    setLoading(true);
    setError(null);
    try {
      let endpoint = '';
      if (status === 'pending') {
        endpoint = `/api/principal/students/pending?department=${department}`;
      } else if (status === 'approved') {
        endpoint = `/api/principal/students/approved?department=${department}`;
      } else if (status === 'all') {
        endpoint = `/api/principal/students/all?department=${department}`;
      }
      console.log(`[PrincipalManageStudentsPage] Fetching Students for department: ${department}, status: ${status}`);
      const response = await fetch(endpoint);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.success) {
        setStudents(data.data);
        console.log(`[PrincipalManageStudentsPage] Fetched ${data.data.length} Students.`);
      } else {
        setError(data.message || "Failed to fetch Student requests.");
      }
    } catch (e) {
      console.error("Error fetching Student requests:", e);
      setError("Failed to load Student requests. Please try again later.");
    } finally {
      setLoading(false);
    }
  };



  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600">Loading Students...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <PrincipalSidebar />

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-[#4C9DA8]">Manage Students</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 text-xl font-semibold">Welcome, {principalName}</span>
            <div className="bg-[#4C9DA8] rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-xl border-2 border-[#ECBE50]">
              {principalInitial}
            </div>
          </div>
        </header>

        <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-[#ECBE50]">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6">Student Management</h2>

            {/* Department Filter */}
            <div className="mb-6">
              <label htmlFor="departmentFilter" className="block text-sm font-semibold text-[#4C9DA8] mb-2">Filter by Department:</label>
              <select
                id="departmentFilter"
                value={selectedDepartment}
                onChange={e => setSelectedDepartment(e.target.value)}
                className="w-full md:w-1/3 px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#ECBE50]"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter Tabs */}
            <div className="flex space-x-6 mb-8">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-8 py-3 rounded-xl text-lg font-bold transition-all duration-300 shadow-md
                  ${activeTab === 'all' ? 'bg-[#ECBE50] text-[#4C9DA8] scale-105' : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105'}`}
              >
                All Students
              </button>
              <button
                onClick={() => setActiveTab('pending')}
                className={`px-8 py-3 rounded-xl text-lg font-bold transition-all duration-300 shadow-md
                  ${activeTab === 'pending' ? 'bg-yellow-500 text-white scale-105' : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105'}`}
              >
                Pending Students
              </button>
              <button
                onClick={() => setActiveTab('approved')}
                className={`px-8 py-3 rounded-xl text-lg font-bold transition-all duration-300 shadow-md
                  ${activeTab === 'approved' ? 'bg-green-500 text-white scale-105' : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105'}`}
              >
                Approved Students
              </button>
            </div>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6" role="alert">
                <strong className="font-bold">Error!</strong>
                <span className="block sm:inline"> {error}</span>
              </div>
            )}

            {students.length === 0 ? (
              <p className="text-gray-600 text-xl text-center py-10">No {activeTab} Students to display.</p>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-full bg-white ">
                  <thead>
                    <tr>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Register No
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Name
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Department
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Year
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Email
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Mobile No
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8] rounded-tr-lg">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student, index) => (
                      <tr key={student._id} className={`transition-colors duration-200 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100`}>
                        <td className="py-4 px-6 text-gray-700 font-medium">{student.registerNo}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{student.name}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{student.department}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{student.year}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{student.email}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{student.mobileNumber}</td>
                        <td className="py-4 px-6 text-gray-700 text-left">
                          {student.isApproved === true ? (
                            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-green-500 text-white shadow-sm">
                              <svg className="-ml-1 mr-2 h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              Approved
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-yellow-500 text-white shadow-sm">
                              Pending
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
    </div>
  );
}
