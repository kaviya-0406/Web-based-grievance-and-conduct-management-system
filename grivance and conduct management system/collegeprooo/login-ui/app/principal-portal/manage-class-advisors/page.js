"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import PrincipalSidebar from '@/components/PrincipalSidebar';
import emailjs from '@emailjs/browser';

export default function PrincipalManageClassAdvisorsPage() {
  const router = useRouter();
  const [principalName, setPrincipalName] = useState("Principal");
  const [principalInitial, setPrincipalInitial] = useState("P");
  const [classAdvisors, setClassAdvisors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [departments, setDepartments] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [activeTab, setActiveTab] = useState('pending'); // 'all', 'approved', 'pending'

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

    if (storedUserId && storedUserType === 'principal') {
      setPrincipalName(storedUserName);
      setPrincipalInitial(storedUserName.charAt(0).toUpperCase());
      fetchDepartments();
    } else {
      router.push('/'); // Redirect to login if not authenticated
    }
  }, [router]);

  useEffect(() => {
    if (principalName !== 'Principal') { // Only fetch if principal name is set, indicating authenticated
        fetchClassAdvisors(selectedDepartment, activeTab);
    }
  }, [selectedDepartment, activeTab, principalName]);

  const fetchDepartments = async () => {
    try {
      const response = await fetch('/api/departments');
      const data = await response.json();
      if (data.success) {
        setDepartments(['All', ...data.data]);
      } else {
        console.error("Failed to fetch departments:", data.message);
      }
    } catch (e) {
      console.error("Error fetching departments:", e);
    }
  };

  const fetchClassAdvisors = async (department, status) => {
    setLoading(true);
    setError(null);
    try {
      let endpoint = '';
      if (status === 'pending') {
        endpoint = `/api/principal/class-advisors/pending?department=${department}`;
      } else if (status === 'approved') {
        endpoint = `/api/principal/class-advisors/approved?department=${department}`;
      } else if (status === 'all') {
        endpoint = `/api/principal/class-advisors/all?department=${department}`;
      }
      console.log(`[PrincipalManageClassAdvisorsPage] Fetching Class Advisors for department: ${department}, status: ${status}`);
      const response = await fetch(endpoint);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.success) {
        setClassAdvisors(data.data);
        console.log(`[PrincipalManageClassAdvisorsPage] Fetched ${data.data.length} Class Advisors.`);
      } else {
        setError(data.message || "Failed to fetch Class Advisor requests.");
      }
    } catch (e) {
      console.error("Error fetching Class Advisor requests:", e);
      setError("Failed to load Class Advisor requests. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async (classAdvisorId, classAdvisorEmail, classAdvisorName, isApproved) => {
    if (!window.confirm(`Are you sure you want to ${isApproved ? 'approve' : 'reject'} this Class Advisor? ${isApproved ? 'An email with login credentials will be sent upon approval.' : ''}`)) {
      return;
    }

    try {
      // Call the HOD API to approve/reject Class Advisor, as Principal uses the same mechanism
      const response = await fetch("/api/hod/approve-class-advisor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ classAdvisorId, isApproved }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        if (isApproved && data.generatedPassword && classAdvisorEmail && classAdvisorName) {
          // Check if EmailJS environment variables are set
          const emailServiceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
          const emailTemplateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
          const emailPublicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

          if (!emailServiceId || !emailTemplateId || !emailPublicKey) {
            console.warn("⚠️ EmailJS environment variables are not set. Email will not be sent.");
            alert("Class Advisor approved successfully! Note: EmailJS is not configured, so email was not sent.");
            fetchClassAdvisors(selectedDepartment, activeTab);
            return;
          }

          const templateParams = {
            to_name: classAdvisorName,
            to_email: classAdvisorEmail,
            message: `Your account has been approved by the Principal. Your password is: ${data.generatedPassword}. Please log in and consider changing your password.`,
          };

          try {
            await emailjs.send(
              emailServiceId,
              emailTemplateId,
              templateParams,
              emailPublicKey
            );
            alert("Approval successful, email with credentials sent!");
          } catch (emailError) {
            console.error("Error sending email:", emailError);
            const errorMessage = emailError?.text || emailError?.message || "Unknown error";
            console.error("EmailJS Error Details:", errorMessage);
            alert(`Approval successful, but email sending failed. Error: ${errorMessage}`);
          }
        } else if (!isApproved) {
          alert("Class Advisor request rejected and deleted.");
        }
        fetchClassAdvisors(selectedDepartment, activeTab); // Refresh the list
      } else {
        setError(data.message || "Failed to update approval status.");
      }
    } catch (e) {
      console.error("Error updating Class Advisor approval status:", e);
      setError("Failed to update approval status. Please try again.");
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
      <PrincipalSidebar />

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-[#4C9DA8]">Manage Class Advisors</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 text-xl font-semibold">Welcome, {principalName}</span>
            <div className="bg-[#4C9DA8] rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-xl border-2 border-[#ECBE50]">
              {principalInitial}
            </div>
          </div>
        </header>

        <div className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-[#ECBE50]">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6">Class Advisor Management</h2>

            {/* Department Filter */}
            <div className="mb-6">
              <label htmlFor="departmentFilter" className="block text-sm font-semibold text-[#4C9DA8] mb-2">Filter by Department:</label>
              <select
                id="departmentFilter"
                value={selectedDepartment}
                onChange={e => setSelectedDepartment(e.target.value)}
                className="w-full md:w-1/3 px-4 py-2 rounded-lg border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#ECBE50]"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            {/* Filter Tabs */}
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
              <p className="text-gray-600 text-xl text-center py-10">No {activeTab} Class Advisors to display.</p>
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
                    {classAdvisors.map((classAdvisor, index) => (
                      <tr key={classAdvisor._id} className={`transition-colors duration-200 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100`}>
                        <td className="py-4 px-6 text-gray-700 font-medium">{classAdvisor.name}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{classAdvisor.email}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{classAdvisor.department}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{classAdvisor.mobileNumber}</td>
                        <td className="py-4 px-6 text-gray-700 text-left">
                          {classAdvisor.isApprovedByHOD === false && activeTab !== 'approved' && (
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleApproval(classAdvisor._id, classAdvisor.email, classAdvisor.name, true)}
                                className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition shadow-sm transform hover:scale-105"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => handleApproval(classAdvisor._id, classAdvisor.email, classAdvisor.name, false)}
                                className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition shadow-sm transform hover:scale-105"
                              >
                                Reject
                              </button>
                            </div>
                          )}
                          {classAdvisor.isApprovedByHOD === true && activeTab !== 'pending' && (
                            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-green-500 text-white shadow-sm">
                              <svg className="-ml-1 mr-2 h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                              </svg>
                              Approved
                            </span>
                          )}
                          {classAdvisor.isApprovedByHOD === false && activeTab === 'pending' && (
                            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-red-500 text-white shadow-sm">
                              Rejected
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
