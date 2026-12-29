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
        <main className="flex-1 p-10 bg-gray-50 flex items-center justify-center">
          <div className="bg-white p-12 rounded-xl shadow-xl border-2 border-[#ECBE50] text-center max-w-2xl w-full transform transition-all duration-300 hover:scale-105">
            <h2 className="text-[#4C9DA8] text-6xl font-extrabold mb-6 leading-tight">Welcome, <span className="text-[#ECBE50]">{classAdvisorName}</span>!</h2>
            <p className="text-gray-700 text-3xl font-semibold mt-4">You are logged in as: <span className="text-[#4C9DA8]">{userRole.charAt(0).toUpperCase() + userRole.slice(1)}</span></p>
          </div>
        </main>
      </div>
    </div>
  );
}
