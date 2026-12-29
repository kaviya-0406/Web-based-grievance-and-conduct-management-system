"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import CounsellorSidebar from '@/components/CounsellorSidebar';

// Reusable Sidebar Component
// The CounsellorSidebar component has been moved to app/components/CounsellorSidebar.jsx

export default function CounsellorDashboardPage() {
  const router = useRouter();
  const [counsellorName, setCounsellorName] = useState("Counsellor");
  const [counsellorInitial, setCounsellorInitial] = useState("C");

  // Temporarily disable authentication for submission
  // useEffect(() => {
  //   const storedUserId = localStorage.getItem('userId');
  //   const storedUserType = localStorage.getItem('userType');
  //   const storedUserName = localStorage.getItem('userName');

  //   if (storedUserId && storedUserType === 'counsellor') {
  //     setCounsellorName(storedUserName);
  //     setCounsellorInitial(storedUserName.charAt(0).toUpperCase());
  //   } else {
  //     router.push('/'); // Redirect to login if not authenticated
  //   }
  // }, [router]);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Sidebar */}
      <CounsellorSidebar />

      {/* Right Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-[#4C9DA8] text-2xl font-bold">Counsellor Dashboard</h1>
          <div className="ml-auto flex items-center space-x-4">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-[#4C9DA8] rounded-full flex items-center justify-center text-white font-bold text-lg border-2 border-[#ECBE50]">
                {counsellorInitial}
              </div>
              <span className="text-lg font-semibold text-[#4C9DA8]">{counsellorName}</span>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <h2 className="text-[#4C9DA8] text-3xl font-extrabold mb-8">Welcome, {counsellorName}!</h2>
          <div className="bg-white p-6 rounded-lg shadow-md border-2 border-[#ECBE50]">
            <p className="text-gray-700 text-lg">This is your Counsellor Dashboard. From here you can:</p>
            <ul className="list-disc list-inside text-gray-600 mt-4 space-y-2">
              <li>View all student queries and their statuses.</li>
              <li>Upload grievances for students.</li>
              <li>Monitor and respond to emergency queries.</li>
              <li>Manage other counsellor-related activities.</li>
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
}
