"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PrincipalSidebar from '@/components/PrincipalSidebar';

export default function PrincipalDashboardPage() {
  const router = useRouter();
  const [principalName, setPrincipalName] = useState("Principal");
  const [principalInitial, setPrincipalInitial] = useState("P");

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'principal') {
      setPrincipalName(storedUserName);
      setPrincipalInitial(storedUserName.charAt(0).toUpperCase());
    } else {
      router.push('/'); // Redirect to login if not authenticated
    }
  }, [router]);

  return (
    <div className="flex h-screen bg-gray-50">
      <PrincipalSidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-[#4C9DA8]">Principal Dashboard</h1>
          <div className="ml-auto flex items-center space-x-4">
            <div className="flex flex-col items-end">
              <span className="text-xl font-semibold text-[#4C9DA8]">Welcome, {principalName}</span>
            </div>
            <div className="w-12 h-12 bg-[#4C9DA8] rounded-full flex items-center justify-center text-white font-bold text-xl border-2 border-[#ECBE50]">
              {principalInitial}
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-[#ECBE50]">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6">Welcome to Your Principal Portal!</h2>
            <p className="text-gray-700 text-lg mb-4">From here, you have an overview of all academic and disciplinary activities within the institution. You can:</p>
            <ul className="list-disc list-inside text-gray-600 space-y-2">
              <li>View and filter all emergency and unsolved queries by department.</li>
              <li>Manage and approve Class Advisors across different departments.</li>
              <li>Oversee Counsellors and their student interactions.</li>
              <li>Monitor student data and their approval statuses.</li>
              <li>Access detailed grievance reports.</li>
              <li>Utilize department-specific filters to get granular insights.</li>
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
}
