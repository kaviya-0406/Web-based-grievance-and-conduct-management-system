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

        <main className="flex-1 p-8 bg-gray-50">
          <h2 className="text-[#4C9DA8] text-3xl font-extrabold mb-8">Your Dashboard</h2>

          <div className="bg-[#4C9DA8] p-6 rounded-lg shadow-md flex items-center justify-between mb-8">
            <span className="text-white font-bold text-xl">Have a question? Add your Query!</span>
            <Link
              href="/student-portal/add-query"
              className="bg-[#ECBE50] text-[#4C9DA8] py-3 px-8 rounded-full font-bold text-lg hover:bg-opacity-90 transition transform hover:scale-105 shadow-md"
            >
              + Add New Query
            </Link>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-2 border-[#ECBE50]">
            <h3 className="text-[#4C9DA8] text-2xl font-bold mb-6">Your Recent Queries</h3>
            {queries.length === 0 ? (
              <p className="text-gray-600 text-lg text-center py-5">No recent queries to display.</p>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-full bg-white ">
                  <thead>
                    <tr>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Query No
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Register No
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Name
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Title of the Query
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Category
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
                    {queries.map((query, index) => (
                      <tr key={index} className={`transition-colors duration-200 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100`}>
                        <td className="py-4 px-6 text-gray-700 font-medium">{index + 1}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.registerNo}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.name}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.title}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{query.category}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${query.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : query.status === 'Approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {query.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{new Date(query.date).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

// Removed the local DashboardLink component as it's now part of StudentSidebar.jsx
// function DashboardLink(...) { ... } // Removed
