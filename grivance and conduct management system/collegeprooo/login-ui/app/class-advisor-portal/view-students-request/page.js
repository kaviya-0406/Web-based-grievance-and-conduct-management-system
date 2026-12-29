"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import emailjs from '@emailjs/browser'; // Import emailjs from @emailjs/browser
import ClassAdvisorSidebar from '@/components/ClassAdvisorSidebar';
import Link from "next/link"; // Added Link import

// Reusable Sidebar Component (from class-advisor-portal/dashboard/page.js)
// The ClassAdvisorSidebar component has been moved to app/components/ClassAdvisorSidebar.jsx

export default function ViewStudentsRequestPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  const [classAdvisorName, setClassAdvisorName] = useState("Class Advisor");
  const [classAdvisorInitial, setClassAdvisorInitial] = useState("CA");
  const [userId, setUserId] = useState(null);
  const [activeTab, setActiveTab] = useState('pending'); // Added activeTab state

  useEffect(() => {
    // Initialize EmailJS only on client side
    if (typeof window !== 'undefined' && process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY) {
      emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY);
    }
  }, []);

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    console.log('ViewStudentsRequestPage - storedUserId:', storedUserId);
    console.log('ViewStudentsRequestPage - storedUserType:', storedUserType);
    console.log('ViewStudentsRequestPage - storedUserName:', storedUserName);

    if (storedUserId && storedUserType === 'classAdvisor') {
      setUserId(storedUserId);
      setClassAdvisorName(storedUserName);
      setClassAdvisorInitial(storedUserName.charAt(0).toUpperCase());
    } else {
      router.push('/'); // Redirect to login if no userId or not a classAdvisor is found
    }
  }, [router]);

  const fetchStudents = async () => {
    const currentUserId = userId; // Use userId from state

    console.log('[ViewStudentsRequestPage - fetchStudents] currentUserId:', currentUserId);

    if (!currentUserId) {
      setError("Class Advisor ID not available for fetching requests.");
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      let endpoint = '';
      if (activeTab === 'approved') {
        endpoint = `/api/class-advisor/students/approved?classAdvisorId=${currentUserId}`;
      } else if (activeTab === 'pending') {
        endpoint = `/api/class-advisor/students/pending?classAdvisorId=${currentUserId}`;
      } else if (activeTab === 'all') {
        endpoint = `/api/class-advisor/students/all?classAdvisorId=${currentUserId}`;
      }
      console.log(`[ViewStudentsRequestPage - fetchStudents] API endpoint for ${activeTab} tab:`, endpoint);

      const response = await fetch(endpoint);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.success) {
        setStudents(data.data);
        console.log(`[ViewStudentsRequestPage] Fetched ${data.data.length} students for tab ${activeTab}:`, data.data);
      } else {
        setError(data.message || "Failed to fetch student requests.");
      }
    } catch (e) {
      console.error("Error fetching student requests:", e);
      setError("Failed to load student requests. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      console.log(`[ViewStudentsRequestPage] Fetching students for ${activeTab} with userId: ${userId}`);
      fetchStudents();
    }
  }, [userId, activeTab]); // Depend on userId and activeTab

  const handleApproval = async (studentId, isApproved) => {
    try {
      const response = await fetch("/api/students/update-approval-status", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ studentId, isApproved }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Send email to student with generated password using emailjs.send
        if (isApproved && data.generatedPassword && data.data.email && data.data.name) {
          // Check if EmailJS environment variables are set
          const emailServiceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
          const emailTemplateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
          const emailPublicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

          if (!emailServiceId || !emailTemplateId || !emailPublicKey) {
            console.warn("⚠️ EmailJS environment variables are not set. Email will not be sent.");
            alert("Student approved successfully! Note: EmailJS is not configured, so email was not sent.");
            return;
          }

          const templateParams = {
            to_name: data.data.name, // Student's name
            to_email: data.data.email, // Student's email
            message: `Your account has been approved. Your password is: ${data.generatedPassword}. Please log in and consider changing your password. `,
          };

          try {
            await emailjs.send(
              emailServiceId,
              emailTemplateId,
              templateParams,
              emailPublicKey
            );
            console.log("✅ Email sent successfully to student:", data.data.email);
            alert("Email with credentials sent successfully!");
          } catch (emailError) {
            console.error("❌ Error sending email via EmailJS:", emailError);
            const errorMessage = emailError?.text || emailError?.message || "Unknown error";
            console.error("EmailJS Error Details:", errorMessage);
            alert(`Approval successful, but email sending failed. Error: ${errorMessage}`);
          }
        }

        // Filter out the updated student from the current view
        setStudents((prevStudents) =>
          prevStudents.filter((student) => student._id !== studentId)
        );
      } else {
        setError(data.message || "Failed to update approval status.");
      }
    } catch (e) {
      console.error("Error updating approval status:", e);
      setError("Failed to update approval status. Please try again.");
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Sidebar */}
      <ClassAdvisorSidebar />

      {/* Right Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-[#4C9DA8] text-2xl font-bold">Student Requests</h1>
          <div className="ml-auto flex items-center space-x-4">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-[#4C9DA8] rounded-full flex items-center justify-center text-white font-bold text-lg border-2 border-[#ECBE50]">
                {classAdvisorInitial}
              </div>
              <span className="text-lg font-semibold text-[#4C9DA8]">{classAdvisorName}</span>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <h2 className="text-[#4C9DA8] text-3xl font-extrabold mb-8">Manage Student Requests</h2>

          {/* Tab Buttons */}
          <div className="flex space-x-6 mb-10">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 shadow-md
                ${activeTab === 'all' ? 'bg-[#ECBE50] text-[#4C9DA8] scale-105' : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105'}`}
            >
              All Students
            </button>
            <button
              onClick={() => setActiveTab('approved')}
              className={`px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 shadow-md
                ${activeTab === 'approved' ? 'bg-green-500 text-white scale-105' : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105'}`}
            >
              Approved Students
            </button>
            <button
              onClick={() => setActiveTab('pending')}
              className={`px-8 py-3 rounded-xl font-bold text-lg transition-all duration-300 shadow-md
                ${activeTab === 'pending' ? 'bg-yellow-500 text-white scale-105' : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105'}`}
            >
              Pending Students
            </button>
          </div>

          {loading ? (
            <div className="text-center mt-8 text-[#4C9DA8] text-xl">Loading student requests...</div>
          ) : error ? (
            <div className="text-center mt-8 text-red-500 text-xl">Error: {error}</div>
          ) : (
            <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-[#ECBE50]">
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-full bg-white ">
                  <thead>
                    <tr>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Register No
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Name
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Gender
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Year
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Department
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Email
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Mobile No
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8] rounded-tr-lg">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.length === 0 ? (
                      <tr>
                        <td colSpan="8" className="py-5 px-6 text-center text-gray-500 ">
                          No students to display in this category.
                        </td>
                      </tr>
                    ) : (
                      students.map((student, index) => (
                        <tr key={student._id} className={`transition-colors duration-200 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100`}>
                          <td className="py-4 px-6 text-gray-700 font-medium">{student.registerNo}</td>
                          <td className="py-4 px-6 text-gray-700 font-medium">
                            {student.name}
                          </td>
                          <td className="py-4 px-6 text-gray-700 font-medium">{student.gender}</td>
                          <td className="py-4 px-6 text-gray-700 font-medium">{student.year}</td>
                          <td className="py-4 px-6 text-gray-700 font-medium">{student.department}</td>
                          <td className="py-4 px-6 text-gray-700 font-medium">{student.email}</td>
                          <td className="py-4 px-6 text-gray-700 font-medium">{student.mobileNumber}</td>
                          <td className="py-4 px-6 text-gray-700 text-left">
                            {activeTab === 'pending' && (
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => handleApproval(student._id, true)}
                                  className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition shadow-sm transform hover:scale-105"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => handleApproval(student._id, false)}
                                  className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition shadow-sm transform hover:scale-105"
                                >
                                  Reject
                                </button>
                              </div>
                            )}
                            {(activeTab === 'approved' || (activeTab === 'all' && student.isApproved)) && (
                              <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-green-500 text-white shadow-sm">
                                <svg className="-ml-1 mr-2 h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                                Approved
                              </span>
                            )}
                            {(activeTab === 'all' && !student.isApproved) && (
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => handleApproval(student._id, true)}
                                  className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition shadow-sm transform hover:scale-105"
                                >
                                  Approve
                                </button>
                                <button
                                  onClick={() => handleApproval(student._id, false)}
                                  className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition shadow-sm transform hover:scale-105"
                                >
                                  Reject
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
