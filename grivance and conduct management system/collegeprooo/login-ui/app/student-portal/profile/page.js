"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
// import Link from "next/link"; // Not needed if using StudentSidebar
import StudentSidebar from '@/components/StudentSidebar';

export default function StudentProfilePage() {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  const [studentName, setStudentName] = useState("Student");
  const [studentInitial, setStudentInitial] = useState("S");

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'student') {
      setStudentName(storedUserName);
      setStudentInitial(storedUserName.charAt(0).toUpperCase());
      const fetchStudentDetails = async () => {
        try {
          setLoading(true);
          console.log('StudentProfilePage - Fetching details for userId:', storedUserId);
          const response = await fetch(`/api/student/${storedUserId}`);
          console.log('StudentProfilePage - API Response Status:', response.status);
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          const data = await response.json();
          if (data.success) {
            setStudent(data.data);
          } else {
            setError(data.message || "Failed to fetch student details.");
          }
        } catch (e) {
          console.error("Error fetching student details:", e);
          setError("Failed to load profile. Please try again later.");
        } finally {
          setLoading(false);
        }
      };

      fetchStudentDetails();
    } else {
      setLoading(false); // Set loading to false if no stored user to prevent infinite loading
      router.push('/'); // Redirect if not authenticated
    }
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600">Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return <div className="text-center mt-8 text-red-500">Error: {error}</div>;
  }

  if (!student) {
    return <div className="text-center mt-8 text-gray-700">No student data found.</div>;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <StudentSidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-[#4C9DA8]">Student Profile</h1>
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

        <main className="flex-1 p-10 bg-gray-50 overflow-y-auto">
          <div className="bg-white p-12 rounded-xl shadow-lg border-2 border-[#ECBE50] max-w-3xl mx-auto">
            <h2 className="text-[#4C9DA8] text-4xl font-extrabold mb-8 text-center">Your Profile Details</h2>
            <div className="flex flex-col items-center mb-8">
              <div className="w-24 h-24 bg-[#4C9DA8] rounded-full flex items-center justify-center text-white text-5xl font-bold mb-4 border-2 border-[#ECBE50]">
                {student.name ? student.name.charAt(0).toUpperCase() : 'S'}
              </div>
              <h2 className="text-3xl font-bold text-[#4C9DA8]">{student.name}</h2>
              <p className="text-gray-600 text-lg">{student.email}</p>
            </div>

            <hr className="border-t border-gray-200 mb-8" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 text-lg">
              <div><span className="font-bold text-[#4C9DA8]">Register No:</span> <span className="text-gray-800 ml-2">{student.registerNo}</span></div>
              <div><span className="font-bold text-[#4C9DA8]">Year:</span> <span className="text-gray-800 ml-2">{student.year}</span></div>
              <div><span className="font-bold text-[#4C9DA8]">Department:</span> <span className="text-gray-800 ml-2">{student.department}</span></div>
              <div><span className="font-bold text-[#4C9DA8]">Gender:</span> <span className="text-gray-800 ml-2">{student.gender}</span></div>
              <div><span className="font-bold text-[#4C9DA8]">Mobile Number:</span> <span className="text-gray-800 ml-2">{student.mobileNumber}</span></div>
              <div><span className="font-bold text-[#4C9DA8]">Date of Birth:</span> <span className="text-gray-800 ml-2">{new Date(student.dob).toLocaleDateString()}</span></div>
              <div>
                <span className="font-bold text-[#4C9DA8]">Approval Status:</span>
                <span className={`ml-2 px-4 py-1 rounded-full text-sm font-bold ${student.isApproved ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'}`}>
                  {student.isApproved ? 'Approved' : 'Pending'}
                </span>
              </div>
              <div><span className="font-bold text-[#4C9DA8]">Class Advisor:</span> <span className="text-gray-800 ml-2">{student.classAdvisor ? student.classAdvisor.name : 'N/A'}</span></div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
