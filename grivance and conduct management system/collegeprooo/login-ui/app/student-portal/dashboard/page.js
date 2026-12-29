"use client";

import { useState, useEffect } from "react";
// import Link from "next/link"; // No longer needed as sidebar is a component
import { useRouter } from "next/navigation";
import StudentSidebar from '@/components/StudentSidebar';
import Link from "next/link"; // Keep Link for the Add Query button

export default function StudentDashboardPage() {
  const [queries, setQueries] = useState([]); // This might be for recent queries, check if still needed
  const router = useRouter();

  const [studentName, setStudentName] = useState("Student");
  const [studentInitial, setStudentInitial] = useState("S");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'student') {
      setUserId(storedUserId);
      setStudentName(storedUserName);
      setStudentInitial(storedUserName.charAt(0).toUpperCase());
      setLoading(false); // Set loading to false once user details are loaded
    } else {
      router.push('/');
    }
  }, [router]);

  // Assuming a separate API call for recent queries if needed
  // For now, removing this section if it's not actively being used or is empty
  // If you need to display recent queries here, we would need to implement a fetch function.

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <p className="text-gray-600">Loading dashboard...</p>
    </div>
  );
  if (error) return <div className="text-center mt-8 text-red-500">Error: {error}</div>;

  return (
    <div className="flex h-screen bg-gray-50">
      <StudentSidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-[#4C9DA8]">Welcome, {studentName}!</h1>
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
          <div className="max-w-6xl mx-auto">
            {/* Welcome Section */}
            <div className="bg-white p-8 rounded-lg shadow-md mb-8 border-l-4 border-[#4C9DA8]">
              <h2 className="text-3xl font-bold text-[#4C9DA8] mb-2">Welcome, {studentName}!</h2>
              <p className="text-gray-600">Manage your queries and stay connected with your Class Advisor.</p>
            </div>

            {/* Add Query Card */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-8 border-2 border-[#4C9DA8]">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#4C9DA8] mb-2">Have a Question?</h3>
                  <p className="text-gray-600">Submit your query and get support from your Class Advisor</p>
                </div>
                <Link
                  href="/student-portal/add-query"
                  className="bg-[#4C9DA8] text-white py-3 px-8 rounded-lg font-semibold hover:bg-opacity-90 transition"
                >
                  + Add New Query
                </Link>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-[#4C9DA8]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-700">Total Queries</h3>
                  <div className="bg-[#4C9DA8] bg-opacity-10 p-3 rounded-lg">
                    <svg className="w-8 h-8 text-[#4C9DA8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                    </svg>
                  </div>
                </div>
                <p className="text-4xl font-bold text-[#4C9DA8]">{queries.length}</p>
                <p className="text-sm text-gray-500 mt-2">Queries submitted</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-[#ECBE50]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-700">Pending</h3>
                  <div className="bg-[#ECBE50] bg-opacity-10 p-3 rounded-lg">
                    <svg className="w-8 h-8 text-[#ECBE50]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <p className="text-4xl font-bold text-[#ECBE50]">0</p>
                <p className="text-sm text-gray-500 mt-2">Awaiting response</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-green-500">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-700">Resolved</h3>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <p className="text-4xl font-bold text-green-500">0</p>
                <p className="text-sm text-gray-500 mt-2">Queries resolved</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Link href="/student-portal/add-query">
                  <div className="flex flex-col items-center p-6 border-2 border-gray-200 rounded-lg hover:border-[#4C9DA8] hover:bg-gray-50 transition-colors cursor-pointer">
                    <svg className="w-12 h-12 text-[#4C9DA8] mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <p className="font-semibold text-gray-700">Add Query</p>
                  </div>
                </Link>

                <Link href="/student-portal/view-query">
                  <div className="flex flex-col items-center p-6 border-2 border-gray-200 rounded-lg hover:border-[#ECBE50] hover:bg-gray-50 transition-colors cursor-pointer">
                    <svg className="w-12 h-12 text-[#ECBE50] mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <p className="font-semibold text-gray-700">View Queries</p>
                  </div>
                </Link>

                <Link href="/student-portal/emergency-query">
                  <div className="flex flex-col items-center p-6 border-2 border-gray-200 rounded-lg hover:border-red-500 hover:bg-gray-50 transition-colors cursor-pointer">
                    <svg className="w-12 h-12 text-red-500 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <p className="font-semibold text-gray-700">Emergency Query</p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// Removed the local DashboardLink component as it's now part of StudentSidebar.jsx
// function DashboardLink(...) { ... } // Removed
