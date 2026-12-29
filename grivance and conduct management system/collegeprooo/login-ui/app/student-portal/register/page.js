"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegistrationPage() {
  const [formData, setFormData] = useState({
    name: '',
    registerNo: '', // Added register number
    year: '',
    dob: '',
    department: '',
    gender: '',
    classAdvisor: '',
    email: '',
    mobileNumber: '',
  });
  const [submissionStatus, setSubmissionStatus] = useState(null); // 'pending', 'success', 'error'

  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmissionStatus('pending');

    try {
      const response = await fetch('/api/register/student', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmissionStatus('success');
        // Optionally clear form here if needed, but not strictly required for approval flow
        // setFormData({ name: '', year: '', dob: '', department: '', gender: '', classAdvisor: '', email: '', mobileNumber: '' });
      } else {
        setSubmissionStatus('error');
        console.error('Registration failed:', data.message);
      }
    } catch (error) {
      console.error('Registration submission error:', error);
      setSubmissionStatus('error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#4C9DA8] relative overflow-hidden">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="absolute top-4 left-4 bg-white text-[#4C9DA8] p-2 rounded-full shadow-md hover:bg-gray-100 transition"
        aria-label="Go back"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 19l-7-7m0 0l7-7m-7 7h18"
          />
        </svg>
      </button>

      {/* Background angled shape */}
      <div className="absolute top-0 left-0 w-full h-full bg-[#ECBE50] clip-path"></div>

      {/* Form container */}
      <div className="relative z-10 bg-[#ECBE50] p-10 rounded-2xl shadow-lg w-full max-w-4xl">
        <h2 className="text-2xl font-bold text-center text-[#4C9DA8] mb-6">
          Registration
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-[#4C9DA8] mb-1">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full px-4 py-2 rounded-md border border-gray-300 bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#4C9DA8]"
              required
            />
          </div>

          {/* Register Number */}
          <div>
            <label className="block text-sm font-medium text-[#4C9DA8] mb-1">
              Register No
            </label>
            <input
              type="text"
              name="registerNo"
              value={formData.registerNo}
              onChange={handleChange}
              placeholder="Enter your register number"
              className="w-full px-4 py-2 rounded-md border border-gray-300 bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#4C9DA8]"
              required
            />
          </div>

          {/* Year */}
          <div>
            <label className="block text-sm font-medium text-[#4C9DA8] mb-1">
              Year
            </label>
            <div className="relative">
              <select
                name="year"
                value={formData.year}
                onChange={handleChange}
                className="w-full px-4 py-2 pr-10 rounded-md border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#4C9DA8] appearance-none"
                required
              >
                <option value="" disabled hidden>
                  Choose your year
                </option>
                <option>I</option>
                <option>II</option>
                <option>III</option>
                <option>IV</option>
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                ▼
              </span>
            </div>
          </div>

          {/* DOB */}
          <div>
            <label className="block text-sm font-medium text-[#4C9DA8] mb-1">
              DOB
            </label>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              placeholder="dd-mm-yyyy"
              className="w-full px-4 py-2 rounded-md border border-gray-300 bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#4C9DA8]"
              required
            />
          </div>

          {/* Department */}
          <div>
            <label className="block text-sm font-medium text-[#4C9DA8] mb-1">
              Department
            </label>
            <div className="relative">
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                className="w-full px-4 py-2 pr-10 rounded-md border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#4C9DA8] appearance-none"
                required
              >
                <option value="" disabled hidden>
                  Choose your Department
                </option>
                <option>Agri</option>
                <option>BME</option>
                <option>Civil</option>
                <option>CSE</option>
                <option>EEE</option>
                <option>ECE</option>
                <option>IT</option>
                <option>Mech</option>
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                ▼
              </span>
            </div>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-medium text-[#4C9DA8] mb-1">
              Gender
            </label>
            <div className="relative">
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-4 py-2 pr-10 rounded-md border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#4C9DA8] appearance-none"
                required
              >
                <option value="" disabled hidden>
                  Choose the Gender
                </option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                ▼
              </span>
            </div>
          </div>

          {/* Class Advisor */}
          <div>
            <label className="block text-sm font-medium text-[#4C9DA8] mb-1">
              Class Advisor
            </label>
            <div className="relative">
              <select
                name="classAdvisor"
                value={formData.classAdvisor}
                onChange={handleChange}
                className="w-full px-4 py-2 pr-10 rounded-md border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#4C9DA8] appearance-none"
                required
              >
                <option value="" disabled hidden>
                  Choose your Class Advisor
                </option>
                <option>Mrs.R.Aruna AP/IT</option>
                <option>Mr.R.Palani Kumar AP/IT</option>
              </select>
              <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                ▼
              </span>
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-[#4C9DA8] mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email id"
              className="w-full px-4 py-2 rounded-md border border-gray-300 bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#4C9DA8]"
              required
            />
          </div>

          {/* Mobile Number */}
          <div>
            <label className="block text-sm font-medium text-[#4C9DA8] mb-1">
              Mobile Number
            </label>
            <div className="flex">
              <span className="px-3 py-2 bg-gray-100 border border-r-0 border-gray-300 rounded-l-md text-gray-700">
                +91
              </span>
              <input
                type="text"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                placeholder="Enter your mobile number"
                className="w-full px-4 py-2 rounded-r-md border border-gray-300 bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#4C9DA8]"
                required
              />
            </div>
          </div>

          {/* Submit */}
          <div className="col-span-2 flex justify-center">
            <button
              type="submit"
              className="bg-[#4C9DA8] text-white px-6 py-2 rounded-md hover:bg-[#3A7F87] transition"
              disabled={submissionStatus === 'pending'}
            >
              {submissionStatus === 'pending' ? 'Registering...' : 'Register'}
            </button>
          </div>
        </form>

        {submissionStatus === 'pending' && (
          <p className="text-center text-[#4C9DA8] mt-4">Registration submitted, awaiting advisor approval...</p>
        )}
        {submissionStatus === 'success' && (
          <p className="text-center text-green-500 mt-4">Registration successful! Please wait for advisor approval.</p>
        )}
        {submissionStatus === 'error' && (
          <p className="text-center text-red-500 mt-4">Registration failed. Please try again.</p>
        )}
      </div>

      {/* Custom CSS for diagonal cut */}
      <style jsx>{`
        .clip-diagonal {
          clip-path: polygon(0 0, 100% 20%, 100% 100%, 0 80%);
        }
      `}</style>
    </div>
  );
}
