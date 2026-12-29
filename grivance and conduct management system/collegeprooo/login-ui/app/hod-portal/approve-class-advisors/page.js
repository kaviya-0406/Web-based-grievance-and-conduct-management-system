"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import emailjs from "@emailjs/browser"; // Correctly import emailjs from @emailjs/browser
import HodSidebar from '@/components/HodSidebar'; // Import the HodSidebar component

export default function ApproveClassAdvisorsPage() {
  const [classAdvisors, setClassAdvisors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const router = useRouter();

  const [hodName, setHodName] = useState("HOD"); // State for HOD name
  const [hodInitial, setHodInitial] = useState("H"); // State for HOD initial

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
      setHodName(storedUserName);
      setHodInitial(storedUserName.charAt(0).toUpperCase());
      fetchClassAdvisors();
    } else {
      router.push('/'); // Redirect to login if no userId or not a hod is found
    }
  }, [router]);

  const fetchClassAdvisors = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/hod/class-advisors-pending-approval");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      if (data.success) {
        setClassAdvisors(data.data);
      } else {
        setError(data.message || "Failed to fetch class advisor requests.");
      }
    } catch (e) {
      console.error("Error fetching pending class advisors:", e);
      setError("Failed to load class advisor requests. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async (classAdvisorId, studentEmail, studentName, isApproved) => {
    try {
      const response = await fetch("/api/hod/approve-class-advisor", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ classAdvisorId, isApproved }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // If approved, send email with generated password
        if (isApproved && data.generatedPassword && studentEmail && studentName) {
          // Check if EmailJS environment variables are set
          const emailServiceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
          const emailTemplateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
          const emailPublicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

          if (!emailServiceId || !emailTemplateId || !emailPublicKey) {
            console.warn("⚠️ EmailJS environment variables are not set. Email will not be sent.");
            alert("Class Advisor approved successfully! Note: EmailJS is not configured, so email was not sent.");
            setClassAdvisors((prevClassAdvisors) =>
              prevClassAdvisors.filter((ca) => ca._id !== classAdvisorId)
            );
            return;
          }

          const templateParams = {
            to_name: studentName, // Class Advisor's name
            to_email: studentEmail, // Class Advisor's email
            message: `Your account has been approved by the HOD. Your password is: ${data.generatedPassword}. Please log in and consider changing your password.`,
          };

          try {
            await emailjs.send(
              emailServiceId,
              emailTemplateId,
              templateParams,
              emailPublicKey
            );
            console.log("✅ Email sent successfully to Class Advisor:", studentEmail);
            alert("Approval successful, email with credentials sent!");
          } catch (emailError) {
            console.error("❌ Error sending email via EmailJS:", emailError);
            const errorMessage = emailError?.text || emailError?.message || "Unknown error";
            console.error("EmailJS Error Details:", errorMessage);
            alert(`Approval successful, but email sending failed. Error: ${errorMessage}`);
          }
        } else if (!isApproved) {
          alert("Class Advisor request rejected and deleted.");
        }

        setClassAdvisors((prevClassAdvisors) =>
          prevClassAdvisors.filter((ca) => ca._id !== classAdvisorId)
        );
      } else {
        setError(data.message || "Failed to update approval status.");
      }
    } catch (e) {
      console.error("Error updating class advisor approval status:", e);
      setError("Failed to update approval status. Please try again.");
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <p className="text-gray-600">Loading pending Class Advisor requests...</p>
    </div>
  );
  if (error) return <div className="text-center mt-8 text-red-500">Error: {error}</div>;

  return (
    <div className="flex h-screen bg-gray-100">
      <HodSidebar /> {/* Add the HodSidebar component here */}

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-[#4C9DA8]">Approve Class Advisors</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-700 text-xl font-semibold">Welcome, {hodName}</span>
            <div className="bg-[#4C9DA8] rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-xl border-2 border-[#ECBE50]">
              {hodInitial}
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-[#ECBE50]">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-6">Pending Class Advisor Requests</h2>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6" role="alert">
                <strong className="font-bold">Error!</strong>
                <span className="block sm:inline"> {error}</span>
              </div>
            )}

            {classAdvisors.length === 0 ? (
              <p className="text-gray-600 text-xl text-center py-10">No pending Class Advisor requests.</p>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-gray-200">
                <table className="min-w-full bg-white ">
                  <thead>
                    <tr>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">Name</th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">Email</th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8]">Department</th>
                      <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-white uppercase tracking-wider bg-[#4C9DA8] rounded-tr-lg">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {classAdvisors.map((classAdvisor, index) => (
                      <tr key={classAdvisor._id} className={`transition-colors duration-200 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'} hover:bg-gray-100`}>
                        <td className="py-4 px-6 text-gray-700 font-medium">{classAdvisor.name}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{classAdvisor.email}</td>
                        <td className="py-4 px-6 text-gray-700 font-medium">{classAdvisor.department}</td>
                        <td className="py-4 px-6 text-gray-700">
                          <button
                            onClick={() => handleApproval(classAdvisor._id, classAdvisor.email, classAdvisor.name, true)}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700 transition shadow-sm transform hover:scale-105 mr-2"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleApproval(classAdvisor._id, null, null, false)}
                            className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-700 transition shadow-sm transform hover:scale-105"
                          >
                            Reject
                          </button>
                        </td>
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
