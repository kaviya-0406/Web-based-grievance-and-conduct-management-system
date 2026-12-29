"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import ClassAdvisorSidebar from "@/components/ClassAdvisorSidebar";

export default function ClassAdvisorProfilePage() {
  const [classAdvisor, setClassAdvisor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();
  const [userId, setUserId] = useState(null);
  const [classAdvisorName, setClassAdvisorName] = useState("Class Advisor");
  const [classAdvisorInitial, useStateClassAdvisorInitial] = useState("CA");

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'classAdvisor') {
      setUserId(storedUserId);
      setClassAdvisorName(storedUserName);
      useStateClassAdvisorInitial(storedUserName.charAt(0).toUpperCase());
    } else {
      router.push('/');
    }
  }, [router]);

  useEffect(() => {
    if (userId) {
      const fetchClassAdvisorDetails = async () => {
        try {
          setLoading(true);
          const response = await fetch(`/api/class-advisor/${userId}`);
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          const data = await response.json();
          if (data.success) {
            setClassAdvisor(data.data);
          } else {
            setError(data.message || "Failed to fetch class advisor details.");
          }
        } catch (e) {
          console.error("Error fetching class advisor details:", e);
          setError("Failed to load class advisor details. Please try again later.");
        } finally {
          setLoading(false);
        }
      };

      fetchClassAdvisorDetails();
    }
  }, [userId]);

  if (loading) return <div className="text-center mt-8 text-[#4C9DA8] text-xl">Loading profile...</div>;
  if (error) return <div className="text-center mt-8 text-red-500 text-xl">Error: {error}</div>;
  if (!classAdvisor) return <div className="text-center mt-8 text-gray-700">No Class Advisor details found.</div>;

  return (
    <div className="flex h-screen bg-gray-50">
      <ClassAdvisorSidebar />
      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-[#4C9DA8] text-3xl font-extrabold">Class Advisor Profile</h1>
          <div className="ml-auto flex items-center space-x-4">
            <div className="flex flex-col items-end">
              <span className="text-xl font-semibold text-[#4C9DA8]">{classAdvisorName}</span>
              <span className="text-md text-gray-600">Class Advisor</span>
            </div>
            <div className="w-12 h-12 bg-[#4C9DA8] rounded-full flex items-center justify-center text-white font-bold text-xl border-2 border-[#ECBE50]">
                {classAdvisorInitial}
            </div>
          </div>
        </header>

        <main className="flex-1 p-10 bg-gray-50 overflow-y-auto">
          <div className="bg-white p-12 rounded-xl shadow-lg border-2 border-[#ECBE50] max-w-3xl mx-auto">
            <h2 className="text-[#4C9DA8] text-4xl font-extrabold mb-8 text-center">Your Profile Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 text-lg">
              <div><span className="font-bold text-[#4C9DA8]">Name:</span> <span className="text-gray-800 ml-2">{classAdvisor.name}</span></div>
              <div><span className="font-bold text-[#4C9DA8]">Email:</span> <span className="text-gray-800 ml-2">{classAdvisor.email}</span></div>
              <div><span className="font-bold text-[#4C9DA8]">Date of Birth:</span> <span className="text-gray-800 ml-2">{new Date(classAdvisor.dob).toLocaleDateString()}</span></div>
              <div><span className="font-bold text-[#4C9DA8]">Gender:</span> <span className="text-gray-800 ml-2">{classAdvisor.gender}</span></div>
              <div><span className="font-bold text-[#4C9DA8]">Department:</span> <span className="text-gray-800 ml-2">{classAdvisor.department}</span></div>
              <div><span className="font-bold text-[#4C9DA8]">Mobile Number:</span> <span className="text-gray-800 ml-2">{classAdvisor.mobileNumber}</span></div>
              <div><span className="font-bold text-[#4C9DA8]">Year:</span> <span className="text-gray-800 ml-2">{classAdvisor.year}</span></div>
              <div>
                <span className="font-bold text-[#4C9DA8]">Approved by HOD:</span>
                <span className={`ml-2 px-4 py-1 rounded-full text-sm font-bold ${classAdvisor.isApprovedByHOD ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                  {classAdvisor.isApprovedByHOD ? "Yes" : "No"}
                </span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
