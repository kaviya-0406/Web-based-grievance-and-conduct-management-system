"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import CounsellorSidebar from '@/components/CounsellorSidebar';

// Reusable Sidebar Component
// The CounsellorSidebar component has been moved to app/components/CounsellorSidebar.jsx

export default function CounsellorProfilePage() {
  const router = useRouter();
  const [counsellorData, setCounsellorData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');

    if (storedUserId && storedUserType === 'counsellor') {
      const fetchCounsellorProfile = async () => {
        try {
          setLoading(true);
          const response = await fetch(`/api/counsellor/${storedUserId}`); // New API endpoint needed
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          const data = await response.json();
          if (data.success) {
            setCounsellorData(data.data);
          } else {
            setError(data.message || "Failed to fetch counsellor profile.");
          }
        } catch (e) {
          console.error("Error fetching counsellor profile:", e);
          setError("Failed to load profile. Please try again later.");
        } finally {
          setLoading(false);
        }
      };
      fetchCounsellorProfile();
    } else {
      router.push('/'); // Redirect to login if not authenticated
    }
  }, [router]);

  if (loading) return <div className="text-center mt-8 text-[#4C9DA8] text-xl">Loading profile...</div>;
  if (error) return <div className="text-center mt-8 text-red-500 text-xl">Error: {error}</div>;
  if (!counsellorData) return <div className="text-center mt-8 text-black text-xl">No profile data found.</div>;

  return (
    <div className="flex h-screen bg-gray-100">
      <CounsellorSidebar />

      <div className="flex-1 flex flex-col p-8">
        <header className="bg-white rounded-lg shadow-md p-6 mb-8 flex justify-between items-center">
          <h1 className="text-[#4C9DA8] text-3xl font-bold">Counsellor Profile</h1>
          <div className="flex items-center space-x-4">
            {/* Removed the counsellor profile display from header as per new UI */}
          </div>
        </header>

        <main className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <h2 className="text-[#4C9DA8] text-3xl font-extrabold mb-8">Your Profile Details</h2>

          <div className="bg-white p-8 rounded-lg shadow-md border-2 border-[#ECBE50] max-w-2xl mx-auto space-y-6">
            <div className="flex items-center space-x-4">
              <div className="w-24 h-24 bg-[#4C9DA8] rounded-full flex items-center justify-center text-white font-bold text-4xl border-4 border-[#ECBE50]">
                {counsellorData.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="text-3xl font-bold text-[#4C9DA8]">{counsellorData.name}</p>
                <p className="text-lg text-black">{counsellorData.email}</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-lg text-black"><span className="font-semibold text-[#4C9DA8]">Mobile:</span> {counsellorData.mobileNumber}</p>
              <p className="text-lg text-black"><span className="font-semibold text-[#4C9DA8]">Department:</span> {counsellorData.department}</p>
              <p className="text-lg text-black"><span className="font-semibold text-[#4C9DA8]">HOD:</span> {counsellorData.hod}</p>
              <p className="text-lg text-black"><span className="font-semibold text-[#4C9DA8]">Year:</span> {counsellorData.year}</p>
              <p className="text-lg text-black"><span className="font-semibold text-[#4C9DA8]">DOB:</span> {new Date(counsellorData.dob).toLocaleDateString()}</p>
              <p className="text-lg text-black"><span className="font-semibold text-[#4C9DA8]">Gender:</span> {counsellorData.gender}</p>
            </div>

            <div className="flex justify-center pt-6">
              <button
                onClick={() => alert('Edit profile functionality to be implemented.')}
                className="bg-[#ECBE50] text-[#4C9DA8] px-8 py-3 rounded-full font-bold text-lg shadow-md hover:bg-opacity-90 transition transform hover:scale-105"
              >
                Edit Profile
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
