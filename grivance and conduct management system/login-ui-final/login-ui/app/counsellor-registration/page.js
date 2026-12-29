"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CounsellorRegistrationPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    hod: '',
    year: '',
    dob: '',
    department: '',
    gender: '',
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
      const response = await fetch('/api/register/counsellor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmissionStatus('success');
        // Optionally clear form here
        setFormData({ name: '', email: '', hod: '', year: '', dob: '', department: '', gender: '', mobileNumber: '' });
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
            />
          </div>

          {/* Year */}
          <div>
            <label className="block text-sm font-medium text-[#4C9DA8] mb-1">
              Year
            </label>
            <select
              name="year"
              value={formData.year}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#4C9DA8]"
            >
              <option value="">Choose your year</option>
              <option value="I">I</option>
              <option value="II">II</option>
              <option value="III">III</option>
              <option value="IV">IV</option>
            </select>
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
              placeholder="dd/mm/year"
              className="w-full px-4 py-2 rounded-md border border-gray-300 bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#4C9DA8]"
            />
          </div>

          {/* Department */}
          <div>
            <label className="block text-sm font-medium text-[#4C9DA8] mb-1">
              Department
            </label>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#4C9DA8]"
            >
              <option value="">Choose your Department</option>
              <option value="IT">IT</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="EEE">EEE</option>
              <option value="MECH">MECH</option>
              <option value="BME">BME</option>
            </select>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-sm font-medium text-[#4C9DA8] mb-1">
              Gender
            </label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#4C9DA8]"
            >
              <option value="">Choose the Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Choose your HOD */}
          <div>
            <label className="block text-sm font-medium text-[#4C9DA8] mb-1">
              Choose your HOD
            </label>
            <select
              name="hod"
              value={formData.hod}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md border border-gray-300 bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#4C9DA8]"
            >
              <option value="">Choose your HOD</option>
              <option value="Dr.Preethi,HOD,IT">Dr.Preethi,HOD,IT</option>
              <option value="Dr.ABC,HOT,IT">Dr.ABC,HOT,IT</option>
            </select>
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
            />
          </div>

          {/* Mobile number */}
          <div>
            <label className="block text-sm font-medium text-[#4C9DA8] mb-1">
              Mobile number
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                +91
              </span>
              <input
                type="text"
                name="mobileNumber"
                value={formData.mobileNumber}
                onChange={handleChange}
                placeholder="Enter your mobile number"
                className="flex-1 px-4 py-2 rounded-r-md border border-gray-300 bg-white text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#4C9DA8]"
              />
            </div>
          </div>

          {/* Register Button */}
          <div className="md:col-span-2 flex justify-center mt-4">
            <button
              type="submit"
              className="w-fit px-8 py-3 bg-[#4C9DA8] text-white font-semibold rounded-md hover:opacity-90 transition"
              disabled={submissionStatus === 'pending'}
            >
              {submissionStatus === 'pending' ? 'Registering...' : 'Register'}
            </button>
          </div>

          {/* Submission Status Messages */}
          {submissionStatus === 'success' && (
            <p className="md:col-span-2 text-center text-green-600 mt-4">
              Registration successful! Awaiting HOD approval.
            </p>
          )}
          {submissionStatus === 'error' && (
            <p className="md:col-span-2 text-center text-red-600 mt-4">
              Registration failed. Please try again.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
