"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { FiHome, FiUsers, FiLogOut, FiHelpCircle, FiFileText, FiList } from 'react-icons/fi'; // Added icons

export default function HODDashboardPage() {
  const router = useRouter();
  const [hodName, setHodName] = useState("HOD");
  const [hodInitial, setHodInitial] = useState("H");
  const [loading, setLoading] = useState(true); // Track loading state for auth
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'hod') {
      setUserId(storedUserId);
      setHodName(storedUserName);
      setHodInitial(storedUserName.charAt(0).toUpperCase());
      setLoading(false);
    } else {
      router.push('/'); // Redirect to login if not authenticated as HOD
    }
  }, [router]);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem('userId');
      localStorage.removeItem('userType');
      localStorage.removeItem('userName');
      router.push('/'); // Redirect to main login page
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600">Loading HOD Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-6 border-b border-gray-200 flex items-center">
          <div className="bg-[#4C9DA8] rounded-full w-10 h-10 flex items-center justify-center text-white font-bold text-lg">
            {hodInitial}
          </div>
          <span className="ml-3 text-xl font-semibold text-[#4C9DA8]">
            {hodName} <span className="text-gray-500"> (HOD)</span>
          </span>
        </div>
        <nav className="flex-1 p-4">
          <ul>
            <li className="mb-2">
              <Link href="/hod-portal/dashboard" className="flex items-center p-3 text-gray-700 rounded-md hover:bg-[#4C9DA8] hover:text-white transition-colors duration-200">
                <FiHome className="mr-3" /> Dashboard
              </Link>
            </li>
            <li className="mb-2">
              <Link href="/hod-portal/student-queries" className="flex items-center p-3 text-gray-700 rounded-md hover:bg-[#4C9DA8] hover:text-white transition-colors duration-200">
                <FiFileText className="mr-3" /> Student Queries
              </Link>
            </li>
            <li className="mb-2">
              <Link href="/hod-portal/counsellor-reports" className="flex items-center p-3 text-gray-700 rounded-md hover:bg-[#4C9DA8] hover:text-white transition-colors duration-200">
                <FiList className="mr-3" /> Counsellor Reports
              </Link>
            </li>
            <li className="mb-2">
              <Link href="/hod-portal/emergency-queries" className="flex items-center p-3 text-gray-700 rounded-md hover:bg-[#4C9DA8] hover:text-white transition-colors duration-200">
                <FiHelpCircle className="mr-3" /> Emergency Queries
              </Link>
            </li>
            <li className="mb-2">
              <Link href="/hod-portal/manage-class-advisors" className="flex items-center p-3 text-gray-700 rounded-md hover:bg-[#4C9DA8] hover:text-white transition-colors duration-200">
                <FiUsers className="mr-3" /> Class Advisor
              </Link>
            </li>
            <li className="mb-2">
              <Link href="/hod-portal/manage-counsellors" className="flex items-center p-3 text-gray-700 rounded-md hover:bg-[#4C9DA8] hover:text-white transition-colors duration-200">
                <FiUsers className="mr-3" /> Manage Counsellors
              </Link>
            </li>
            <li className="mb-2">
              <Link href="/hod-portal/unsolved-queries" className="flex items-center p-3 text-gray-700 rounded-md hover:bg-[#4C9DA8] hover:text-white transition-colors duration-200">
                <FiList className="mr-3" /> Unsolved Queries
              </Link>
            </li>
          </ul>
        </nav>
        <div className="p-4 border-t border-gray-200">
          <button
            onClick={handleLogout}
            className="flex items-center w-full p-3 text-red-600 rounded-md hover:bg-red-100 transition-colors duration-200"
          >
            <FiLogOut className="mr-3" /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm p-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#4C9DA8]">HOD Dashboard</h1>
          <div className="flex items-center">
            <span className="text-gray-700 text-lg mr-2">Welcome, {hodName}</span>
            <div className="bg-[#4C9DA8] rounded-full w-9 h-9 flex items-center justify-center text-white font-bold text-md">
              {hodInitial}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 p-6 bg-gray-100 overflow-y-auto">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Welcome to your HOD Dashboard!</h2>
            <p className="text-gray-600 mb-6">Use the navigation on the left to manage Class Advisors and other HOD-related tasks.</p>

            {/* Example of dashboard content or summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-blue-50 p-4 rounded-lg shadow-sm">
                <h3 className="text-lg font-semibold text-blue-800 mb-2">Pending Class Advisor Approvals</h3>
                <p className="text-3xl font-bold text-blue-600">5</p>
                <p className="text-sm text-blue-500">Class Advisors awaiting your approval.</p>
                <Link href="/hod-portal/manage-class-advisors" className="mt-3 inline-block text-blue-600 hover:underline text-sm">
                  View Details &rarr;
                </Link>
              </div>
              {/* More dashboard cards can be added here */}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
