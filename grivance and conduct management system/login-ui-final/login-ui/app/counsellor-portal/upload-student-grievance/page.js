"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import CounsellorSidebar from '@/components/CounsellorSidebar';

// Reusable Sidebar Component (from view-student-query/page.js)
// The CounsellorSidebar component has been moved to app/components/CounsellorSidebar.jsx

export default function UploadStudentGrievancePage() {
  const router = useRouter();
  const [counsellorName, setCounsellorName] = useState("Counsellor");
  const [counsellorInitial, setCounsellorInitial] = useState("C");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [counsellorId, setCounsellorId] = useState(null);
  const [grievanceData, setGrievanceData] = useState({
    name: '',
    regno: '',
    year: '',
    category: '',
    activity: '',
    description: '',
    document: null, // For file upload
  });

  useEffect(() => {
    // Temporarily disable authentication for submission
    const storedUserId = localStorage.getItem('userId');
    const storedUserType = localStorage.getItem('userType');
    const storedUserName = localStorage.getItem('userName');

    if (storedUserId && storedUserType === 'counsellor') {
      setCounsellorId(storedUserId);
      setCounsellorName(storedUserName);
      setCounsellorInitial(storedUserName.charAt(0).toUpperCase());
      setLoading(false); // Set loading to false once authentication is checked
    } else {
      router.push('/'); // Redirect to login if not authenticated
    }
  }, [router]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setGrievanceData((prevData) => ({
      ...prevData,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const formData = new FormData();
    formData.append('name', grievanceData.name);
    formData.append('regno', grievanceData.regno);
    formData.append('year', grievanceData.year);
    formData.append('category', grievanceData.category);
    formData.append('activity', grievanceData.activity);
    formData.append('description', grievanceData.description);
    if (grievanceData.document) {
      formData.append('document', grievanceData.document);
    }
    if (counsellorId) {
      formData.append('counsellorId', counsellorId);
    }

    try {
      // This endpoint needs to be created or updated on the backend
      const response = await fetch('/api/counsellor/upload-grievance', {
        method: 'POST',
        // For FormData, Content-Type header is usually not set manually;
        // the browser sets it automatically with the correct boundary
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        alert("Grievance uploaded successfully!");
        setGrievanceData({ 
          name: '', 
          regno: '', 
          year: '', 
          category: '', 
          activity: '', 
          description: '', 
          document: null 
        }); // Clear form
      } else {
        setError(data.message || "Failed to upload grievance.");
      }
    } catch (err) {
      console.error("Error uploading grievance:", err);
      setError("An unexpected error occurred while uploading. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center mt-8 text-[#4C9DA8] text-xl">Loading...</div>;

  return (
    <div className="flex h-screen bg-gray-100">
      <CounsellorSidebar />

      <div className="flex-1 flex flex-col p-8">
        <header className="bg-white rounded-lg shadow-md p-6 mb-8 flex justify-between items-center">
          <h1 className="text-[#4C9DA8] text-3xl font-bold">Counsellor Conduct Page</h1>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-[#4C9DA8] rounded-full flex items-center justify-center text-white font-bold text-lg border-2 border-[#ECBE50]">
                {counsellorInitial}
              </div>
              <span className="text-xl font-semibold text-[#4C9DA8]">{counsellorName}</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-8 bg-gray-50 overflow-y-auto">
          <h2 className="text-[#4C9DA8] text-3xl font-extrabold mb-8">Student Grievance Form</h2>

          <div className="bg-white p-8 rounded-lg shadow-md border-2 border-[#ECBE50] max-w-2xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-[#4C9DA8] mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={grievanceData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#ECBE50] transition-all duration-200"
                    placeholder="Enter student's name"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="year" className="block text-sm font-semibold text-[#4C9DA8] mb-2">Year</label>
                  <div className="relative">
                    <select
                      id="year"
                      name="year"
                      value={grievanceData.year}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#ECBE50] transition-all duration-200 appearance-none pr-10"
                      required
                    >
                      <option value="">Choose your year</option>
                      <option value="1">I</option>
                      <option value="2">II</option>
                      <option value="3">III</option>
                      <option value="4">IV</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="regno" className="block text-sm font-semibold text-[#4C9DA8] mb-2">Regno</label>
                  <input
                    type="text"
                    id="regno"
                    name="regno"
                    value={grievanceData.regno}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#ECBE50] transition-all duration-200"
                    placeholder="Enter Register number"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="category" className="block text-sm font-semibold text-[#4C9DA8] mb-2">Category</label>
                  <div className="relative">
                    <select
                      id="category"
                      name="category"
                      value={grievanceData.category}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#ECBE50] transition-all duration-200 appearance-none pr-10"
                      required
                    >
                      <option value="">Choose your category</option>
                      <option value="Academics">Academics</option>
                      <option value="Discipline">Discipline</option>
                      <option value="Attendance">Attendance</option>
                      <option value="Indisciplinary Activities">Indisciplinary Activities</option>
                      <option value="Other">Other</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                      <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="activity" className="block text-sm font-semibold text-[#4C9DA8] mb-2">Activity</label>
                <input
                  type="text"
                  id="activity"
                  name="activity"
                  value={grievanceData.activity}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#ECBE50] transition-all duration-200"
                  placeholder="Describe the activity..."
                  required
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-semibold text-[#4C9DA8] mb-2">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={grievanceData.description}
                  onChange={handleChange}
                  rows="5"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#ECBE50] transition-all duration-200"
                  placeholder="Write the description of the Student grievance here...."
                  required
                ></textarea>
              </div>

              <div>
                <label htmlFor="document" className="block text-sm font-semibold text-[#4C9DA8] mb-2">Upload file</label>
                <input
                  type="file"
                  id="document"
                  name="document"
                  onChange={handleChange}
                  accept=".pdf" // Restrict to PDF files only
                  className="w-full text-gray-800 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#4C9DA8] file:text-white hover:file:bg-[#397a82] cursor-pointer"
                />
              </div>

              {error && <p className="text-red-500 text-center text-sm">Error: {error}</p>}

              <div className="flex justify-center">
                <button
                  type="submit"
                  className="bg-[#4C9DA8] text-white px-8 py-3 rounded-full font-bold text-lg shadow-md hover:bg-opacity-90 transition transform hover:scale-105"
                  disabled={loading}
                >
                  {loading ? 'Submitting...' : 'Submit'}
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
