"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ClassAdvisorSidebar from '@/components/ClassAdvisorSidebar';

// Reusable Sidebar Component
// The ClassAdvisorSidebar component has been moved to app/components/ClassAdvisorSidebar.jsx

export default function ClassAdvisorDashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false); // Default to false as no initial data fetch
  const [error, setError] = useState(null); // No longer needed for this page
  const [classAdvisorName, setClassAdvisorName] = useState("Class Advisor"); // Default name
  const [classAdvisorInitial, setClassAdvisorInitial] = useState("CA"); // Default initial
  const [userRole, setUserRole] = useState(""); // Default to empty, set from localStorage

  // Temporarily disable authentication for submission
  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'classAdvisor') {
      // setUserId(storedUserId); // Ensure userId is set
      setClassAdvisorName(storedUserName);
      setClassAdvisorInitial(storedUserName.charAt(0).toUpperCase());
      setUserRole(storedUserType); // Set the user role
      // No need to fetch class advisor details again as name is in localStorage
    } else {
      // If not authenticated, the sidebar will handle redirection
      router.push('/');
    }
  }, [router]);

  // Removed useEffect for fetching recent requests as per new requirements

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Sidebar */}
      <ClassAdvisorSidebar />

      {/* Right Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-[#4C9DA8] text-3xl font-extrabold">Welcome, {classAdvisorName}!</h1>
          <div className="ml-auto flex items-center space-x-4">
            <div className="flex flex-col items-end">
              <span className="text-xl font-semibold text-[#4C9DA8]">{classAdvisorName}</span>
              <span className="text-md text-gray-600">{userRole}</span>
            </div>
            <div className="w-12 h-12 bg-[#4C9DA8] rounded-full flex items-center justify-center text-white font-bold text-xl border-2 border-[#ECBE50]">
              {classAdvisorInitial}
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            {/* Welcome Section */}
            <div className="bg-white p-8 rounded-lg shadow-md mb-8 border-l-4 border-[#4C9DA8]">
              <h2 className="text-3xl font-bold text-[#4C9DA8] mb-2">Welcome back, {classAdvisorName}!</h2>
              <p className="text-gray-600">Manage your students and handle their queries efficiently.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-[#4C9DA8]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-700">Total Students</h3>
                  <div className="bg-[#4C9DA8] bg-opacity-10 p-3 rounded-lg">
                    <svg className="w-8 h-8 text-[#4C9DA8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                </div>
                <p className="text-4xl font-bold text-[#4C9DA8]">45</p>
                <p className="text-sm text-gray-500 mt-2">Students under your guidance</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-[#ECBE50]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-700">Pending Queries</h3>
                  <div className="bg-[#ECBE50] bg-opacity-10 p-3 rounded-lg">
                    <svg className="w-8 h-8 text-[#ECBE50]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <p className="text-4xl font-bold text-[#ECBE50]">8</p>
                <p className="text-sm text-gray-500 mt-2">Awaiting your response</p>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-red-500">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-700">Emergency Queries</h3>
                  <div className="bg-red-50 p-3 rounded-lg">
                    <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                </div>
                <p className="text-4xl font-bold text-red-500">2</p>
                <p className="text-sm text-gray-500 mt-2">Requires immediate attention</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">Quick Actions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <button 
                  onClick={() => router.push('/class-advisor-portal/view-students-request')}
                  className="flex flex-col items-center p-6 border-2 border-gray-200 rounded-lg hover:border-[#4C9DA8] hover:bg-gray-50 transition-colors"
                >
                  <svg className="w-12 h-12 text-[#4C9DA8] mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  <p className="font-semibold text-gray-700">Student Requests</p>
                </button>

                <button 
                  onClick={() => router.push('/class-advisor-portal/view-student-details')}
                  className="flex flex-col items-center p-6 border-2 border-gray-200 rounded-lg hover:border-[#ECBE50] hover:bg-gray-50 transition-colors"
                >
                  <svg className="w-12 h-12 text-[#ECBE50] mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  <p className="font-semibold text-gray-700">View Students</p>
                </button>

                <button 
                  onClick={() => router.push('/class-advisor-portal/student-queries')}
                  className="flex flex-col items-center p-6 border-2 border-gray-200 rounded-lg hover:border-[#4C9DA8] hover:bg-gray-50 transition-colors"
                >
                  <svg className="w-12 h-12 text-[#4C9DA8] mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                  <p className="font-semibold text-gray-700">Student Queries</p>
                </button>

                <button 
                  onClick={() => router.push('/class-advisor-portal/emergency-query')}
                  className="flex flex-col items-center p-6 border-2 border-gray-200 rounded-lg hover:border-red-500 hover:bg-gray-50 transition-colors"
                >
                  <svg className="w-12 h-12 text-red-500 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  <p className="font-semibold text-gray-700">Emergency</p>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
