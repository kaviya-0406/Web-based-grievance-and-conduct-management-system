"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import HodSidebar from '@/components/HodSidebar'; // Import the new HodSidebar component
// import Link from 'next/link'; // No longer needed for sidebar links
// import { FiHome, FiUsers, FiLogOut } from 'react-icons/fi'; // Icons moved to HodSidebar
import emailjs from '@emailjs/browser';

export default function ManageClassAdvisorsPage() {
  const router = useRouter();
  const [hodName, setHodName] = useState("HOD");
  const [hodInitial, setHodInitial] = useState("H");
  const [classAdvisors, setClassAdvisors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(null);
  const [activeTab, setActiveTab] = useState('pending'); // Default to pending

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

    if (storedUserId && storedUserType === 'hod') {
      setUserId(storedUserId);
      setHodName(storedUserName);
      setHodInitial(storedUserName.charAt(0).toUpperCase());
      fetchClassAdvisors(activeTab);
    } else {
      router.push('/'); // Redirect to login if not authenticated as HOD
    }
  }, [router, activeTab]);

  const fetchClassAdvisors = async (status) => {
    setLoading(true);
    setError(null);
    try {
      if (!userId) {
        setError('User ID not found');
        setLoading(false);
        return;
      }

      let apiUrl = '';
      if (status === 'pending') {
        apiUrl = `/api/hod/class-advisors/pending-approval?hodId=${userId}`;
      } else if (status === 'approved') {
        apiUrl = `/api/hod/class-advisors/approved-approval?hodId=${userId}`;
      } else if (status === 'all') {
        apiUrl = `/api/hod/class-advisors/all-approval?hodId=${userId}`;
      } else {
        setError('Invalid status filter.');
        setLoading(false);
        return;
      }

      const response = await fetch(apiUrl);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.success) {
        setClassAdvisors(data.data);
      } else {
        setError(data.message || `Failed to fetch ${status} Class Advisors.`);
      }
    } catch (e) {
      console.error(`Error fetching ${status} Class Advisors:`, e);
      setError(`Failed to load ${status} Class Advisors. Please try again later.`);
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async (classAdvisorId, approve, email) => {
    const confirmationMessage = approve
      ? "Are you sure you want to approve this Class Advisor? An email with login credentials will be sent."
      : "Are you sure you want to reject this Class Advisor?";

    if (!window.confirm(confirmationMessage)) return;

    try {
      const response = await fetch('/api/hod/class-advisors/approve-reject', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ classAdvisorId, isApprovedByHOD: approve }),
      });

      const data = await response.json();
      console.log("l",data);
      if (response.ok && data.success) {
        alert(`Class Advisor ${approve ? 'approved' : 'rejected'} successfully.`);

        if (approve) {
          console.log("data",data.data);
          console.log("data.password",data.data.password);
          
          // Check if EmailJS environment variables are set
          const emailServiceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
          const emailTemplateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
          const emailPublicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

          if (!emailServiceId || !emailTemplateId || !emailPublicKey) {
            console.warn("⚠️ EmailJS environment variables are not set. Email will not be sent.");
            alert("Class Advisor approved successfully! Note: EmailJS is not configured, so email was not sent.");
            return;
          }

          const templateParams = {
            to_email: email,
            to_name: data.data.name || 'Class Advisor',
            message: `Your account has been approved by the HOD. Your password is: ${data.data.password}. Please log in and consider changing your password.`,
          };

          try {
            const result = await emailjs.send(
              emailServiceId,
              emailTemplateId,
              templateParams,
              emailPublicKey
            );
            console.log("✅ Email sent:", result);
            alert("Email with credentials sent successfully!");
          } catch (err) {
            console.error("❌ Email send failed:", err);
            const errorMessage = err?.text || err?.message || "Unknown error";
            console.error("EmailJS Error Details:", errorMessage);
            alert(`Approval successful, but email sending failed. Error: ${errorMessage}`);
          }
        }

        fetchClassAdvisors(activeTab); // Refresh list
      } else {
        alert(data.message || `Failed to ${approve ? 'approve' : 'reject'} Class Advisor.`);
      }
    } catch (e) {
      console.error("❌ Error approving/rejecting:", e);
      alert("Something went wrong.");
    }
  };

  const handleLogout = () => { // Removed, as it's now handled by HodSidebar
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem('userId');
      localStorage.removeItem('userType');
      localStorage.removeItem('userName');
      router.push('/');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600">Loading Class Advisors...</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <HodSidebar /> {/* Use the new HodSidebar component */}

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-[#4C9DA8]">Manage Class Advisors</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 text-xl font-semibold">Welcome, {hodName}</span>
            <div className="bg-[#4C9DA8] rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-xl border-2 border-[#ECBE50]">
              {hodInitial}
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-[#ECBE50]">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6">Class Advisor Requests</h2>

            {/* Tabs */}
            <div className="flex space-x-6 mb-8">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-8 py-3 rounded-xl text-lg font-bold transition-all duration-300 shadow-md
                  ${activeTab === 'all' ? 'bg-[#ECBE50] text-[#4C9DA8] scale-105' : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105'}`}
              >
                All Class Advisors
              </button>
              <button
                onClick={() => setActiveTab('pending')}
                className={`px-8 py-3 rounded-xl text-lg font-bold transition-all duration-300 shadow-md
                  ${activeTab === 'pending' ? 'bg-yellow-500 text-white scale-105' : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105'}`}
              >
                Pending Class Advisors
              </button>
              <button
                onClick={() => setActiveTab('approved')}
                className={`px-8 py-3 rounded-xl text-lg font-bold transition-all duration-300 shadow-md
                  ${activeTab === 'approved' ? 'bg-green-500 text-white scale-105' : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:scale-105'}`}
              >
                Approved Class Advisors
              </button>
            </div>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6" role="alert">
                <strong className="font-bold">Error!</strong>
                <span className="block sm:inline"> {error}</span>
              </div>
            )}

            {classAdvisors.length === 0 ? (
              <p className="text-gray-600 text-lg">No {activeTab} Class Advisors to display.</p>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-full bg-white ">
                  <thead>
                    <tr>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Name
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Email
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Department
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">
                        Mobile Number
                      </th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8] rounded-tr-lg">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {classAdvisors.map((ca, index) => (
                      <tr key={ca._id} className={`transition-colors duration-200 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100`}>
                        <td className="py-4 px-6 text-gray-700 font-medium">{ca.name}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{ca.email}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{ca.department}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{ca.mobileNumber}</td>
                        <td className="py-4 px-6 text-gray-700 text-left">
                          {activeTab === 'pending' && (
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleApproval(ca._id, true, ca.email)}
                                className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition shadow-sm transform hover:scale-105"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleApproval(ca._id, false, ca.email)}
                                className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition shadow-sm transform hover:scale-105"
                              >
                                Reject
                              </button>
                            </div>
                          )}
                          {(activeTab === 'approved' || (activeTab === 'all' && ca.isApprovedByHOD)) && (
                            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-green-500 text-white shadow-sm">
                              <svg className="-ml-1 mr-2 h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              Approved
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
