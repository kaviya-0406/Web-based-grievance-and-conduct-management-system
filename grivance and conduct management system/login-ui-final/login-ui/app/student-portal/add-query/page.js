"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
// import Link from 'next/link'; // No longer needed as sidebar is a component
import StudentSidebar from '@/components/StudentSidebar';
import Link from "next/link"; // Keep Link for the Add Query button within the main content

export default function AddQueryPage() {
  const [formData, setFormData] = useState({
    category: '',
    title: '',
    description: '',
  });
  const [submissionStatus, setSubmissionStatus] = useState(null); // 'pending', 'success', 'error'
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [selectedEmergencyRecipient, setSelectedEmergencyRecipient] = useState([]); // Changed to array
  const router = useRouter();

  const [userId, setUserId] = useState(null);
  const [studentName, setStudentName] = useState("Student");
  const [studentInitial, setStudentInitial] = useState("S");

  useEffect(() => {
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'student') {
      setUserId(storedUserId);
      setStudentName(storedUserName);
      setStudentInitial(storedUserName.charAt(0).toUpperCase());
    } else {
      router.push('/'); // Redirect to login if no userId or not a student is found
    }
  }, [router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData, 
      [name]: value 
    }));
  };

  const handleRecipientChange = (e) => {
    const { value, checked } = e.target;
    setSelectedEmergencyRecipient((prevRecipients) => {
      if (checked) {
        return [...prevRecipients, value];
      } else {
        return prevRecipients.filter((recipient) => recipient !== value);
      }
    });
  };

  const handleModalSend = () => {
    if (selectedEmergencyRecipient.length === 0) {
      alert('Please select at least one person to send the emergency query to.');
      return;
    }
    setShowEmergencyModal(false);
    handleSubmit(null, true); // Pass true to indicate modal initiation
  };

  const handleModalCancel = () => {
    setShowEmergencyModal(false);
    setSelectedEmergencyRecipient([]); // Clear selected recipients
    setFormData((prevData) => ({ ...prevData, category: '' })); // Reset category
  };

  const handleSubmit = async (e, isModalInitiated = false) => {
    if (e) e.preventDefault(); 

    if (formData.category === 'Emergency' && !isModalInitiated) {
      setShowEmergencyModal(true);
      return;
    }

    if (!userId) { // Use userId here
      console.error("No user ID found. Redirecting to login.");
      // router.push('/'); // Comment out this redirect too
      return;
    }

    setSubmissionStatus('pending');

    try {
      const studentId = userId; // Use userId as studentId for the API

      const response = await fetch('/api/query/add', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          ...formData, 
          studentId, 
          emergencyRecipient: formData.category === 'Emergency' ? selectedEmergencyRecipient : undefined
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmissionStatus('success');
        setFormData({ category: '', title: '', description: '' });
        setSelectedEmergencyRecipient([]);
        router.push('/student-portal/dashboard'); // Redirect to dashboard on success
      } else {
        setSubmissionStatus('error');
        console.error('Query submission failed:', data.message);
      }
    } catch (error) {
      console.error('Query submission error:', error);
      setSubmissionStatus('error');
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <StudentSidebar />

      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-3xl font-extrabold text-[#4C9DA8]">Add Query</h1>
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

        <main className="flex-1 p-10 bg-gray-50 overflow-y-auto flex items-center justify-center">
          <div className="bg-white p-12 rounded-xl shadow-lg border-2 border-[#ECBE50] w-full max-w-2xl">
            <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-8">
              Add Your Query
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Category */}
              <div>
                <label className="block text-sm font-semibold text-[#4C9DA8] mb-2">
                  Category
                </label>
                <div className="relative">
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-3 pr-10 rounded-lg border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#ECBE50] appearance-none transition-all duration-200"
                    required
                  >
                    <option value="" disabled hidden>
                      Choose your category
                    </option>
                    <option>Academic</option>
                    <option>Personal</option>
                    <option>Emergency</option>
                  </select>
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500 text-lg">
                    ▼
                  </span>
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-[#4C9DA8] mb-2">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter your Subject"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#ECBE50] transition-all duration-200"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-[#4C9DA8] mb-2">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Write your description of the query here...."
                  rows="6"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#ECBE50] transition-all duration-200"
                  required
                ></textarea>
              </div>

              {/* Buttons */}
              <div className="flex justify-end space-x-4 pt-4">
                <button
                  type="submit"
                  className="bg-[#4C9DA8] text-white px-8 py-3 rounded-full font-bold shadow-md hover:bg-opacity-90 transition transform hover:scale-105"
                  disabled={submissionStatus === 'pending'}
                >
                  {submissionStatus === 'pending' ? 'Submitting...' : 'Submit Query'}
                </button>
                <button
                  type="button"
                  onClick={() => router.push('/student-portal/dashboard')}
                  className="bg-gray-300 text-gray-700 px-8 py-3 rounded-full font-bold shadow-md hover:bg-gray-400 transition transform hover:scale-105"
                >
                  Cancel
                </button>
              </div>
            </form>

            {submissionStatus === 'pending' && (
              <p className="text-center text-[#4C9DA8] mt-4 text-lg font-semibold">Submitting query...</p>
            )}
            {submissionStatus === 'success' && (
              <p className="text-center text-green-600 mt-4 text-lg font-semibold">Query submitted successfully!</p>
            )}
            {submissionStatus === 'error' && (
              <p className="text-center text-red-600 mt-4 text-lg font-semibold">Query submission failed. Please try again.</p>
            )}
          </div>
        </main>

        {/* Emergency Modal */}
        {showEmergencyModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md text-center border-2 border-[#ECBE50]">
              <h3 className="text-2xl font-bold text-[#4C9DA8] mb-6">Select Authorities for Emergency Query</h3>
              <p className="text-gray-700 mb-6">Please choose who should receive this emergency query.</p>
              <div className="space-y-4 mb-8 text-left">
                <label className="flex items-center p-4 bg-gray-50 rounded-lg shadow-sm hover:bg-gray-100 transition-colors cursor-pointer border border-gray-200">
                  <input
                    type="checkbox"
                    name="emergencyRecipient"
                    value="Counsellor"
                    checked={selectedEmergencyRecipient.includes('Counsellor')}
                    onChange={handleRecipientChange}
                    className="form-checkbox h-5 w-5 text-[#4C9DA8] rounded-md focus:ring-[#ECBE50] transition-all duration-200"
                  />
                  <span className="ml-4 text-base font-medium text-gray-800">Counsellor</span>
                </label>
                <label className="flex items-center p-4 bg-gray-50 rounded-lg shadow-sm hover:bg-gray-100 transition-colors cursor-pointer border border-gray-200">
                  <input
                    type="checkbox"
                    name="emergencyRecipient"
                    value="Class Advisor"
                    checked={selectedEmergencyRecipient.includes('Class Advisor')}
                    onChange={handleRecipientChange}
                    className="form-checkbox h-5 w-5 text-[#4C9DA8] rounded-md focus:ring-[#ECBE50] transition-all duration-200"
                  />
                  <span className="ml-4 text-base font-medium text-gray-800">Class Advisor</span>
                </label>
                <label className="flex items-center p-4 bg-gray-50 rounded-lg shadow-sm hover:bg-gray-100 transition-colors cursor-pointer border border-gray-200">
                  <input
                    type="checkbox"
                    name="emergencyRecipient"
                    value="HOD"
                    checked={selectedEmergencyRecipient.includes('HOD')}
                    onChange={handleRecipientChange}
                    className="form-checkbox h-5 w-5 text-[#4C9DA8] rounded-md focus:ring-[#ECBE50] transition-all duration-200"
                  />
                  <span className="ml-4 text-base font-medium text-gray-800">Head of the Department</span>
                </label>
                <label className="flex items-center p-4 bg-gray-50 rounded-lg shadow-sm hover:bg-gray-100 transition-colors cursor-pointer border border-gray-200">
                  <input
                    type="checkbox"
                    name="emergencyRecipient"
                    value="Principal"
                    checked={selectedEmergencyRecipient.includes('Principal')}
                    onChange={handleRecipientChange}
                    className="form-checkbox h-5 w-5 text-[#4C9DA8] rounded-md focus:ring-[#ECBE50] transition-all duration-200"
                  />
                  <span className="ml-4 text-base font-medium text-gray-800">Principal</span>
                </label>
              </div>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={handleModalSend}
                  className="bg-[#4C9DA8] text-white px-8 py-3 rounded-full font-bold shadow-md hover:bg-opacity-90 transition transform hover:scale-105"
                >
                  Send Query
                </button>
                <button
                  onClick={handleModalCancel}
                  className="bg-gray-300 text-gray-700 px-8 py-3 rounded-full font-bold shadow-md hover:bg-gray-400 transition transform hover:scale-105"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
