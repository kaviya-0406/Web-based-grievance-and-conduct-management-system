"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { FiHome, FiUser, FiPlusCircle, FiEye, FiAlertTriangle, FiLogOut } from 'react-icons/fi';

function StudentSidebar() {
  const router = useRouter();
  const isActive = (href) => router.pathname === href;

  const [studentName, setStudentName] = useState("Student");
  const [studentInitial, setStudentInitial] = useState("S");

  useEffect(() => {
    const storedUserName = localStorage.getItem('userName');
    if (storedUserName) {
      setStudentName(storedUserName);
      setStudentInitial(storedUserName.charAt(0).toUpperCase());
    }
  }, []);

  const renderIcon = (iconName) => {
    switch (iconName) {
      case 'home': return <FiHome className="mr-3" />;
      case 'user': return <FiUser className="mr-3" />;
      case 'add-query': return <FiPlusCircle className="mr-3" />;
      case 'view-query': return <FiEye className="mr-3" />;
      case 'emergency-query': return <FiAlertTriangle className="mr-3" />;
      case 'logout': return <FiLogOut className="mr-3" />;
      default: return null;
    }
  };

  const DashboardLink = ({ href, icon, label }) => (
    <Link
      href={href}
      className={`flex items-center p-3 rounded-md font-medium transition-colors duration-200 space-x-3
        ${isActive(href) ? 'bg-[#ECBE50] text-[#4C9DA8]' : 'text-gray-700 hover:bg-[#DEDCDC] hover:text-[#4C9DA8]'}`}
    >
      {renderIcon(icon)}
      <span className="text-sm">{label}</span>
    </Link>
  );

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem('userId');
      localStorage.removeItem('userType');
      localStorage.removeItem('userName');
      router.push('/');
    }
  };

  return (
    <div className="w-64 bg-white p-4 flex flex-col h-screen shadow-lg flex-shrink-0">
      <div className="p-6 border-b border-gray-200 flex items-center justify-center mb-6">
          <div className="bg-[#4C9DA8] rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-xl border-2 border-[#ECBE50]">
            {studentInitial}
          </div>
          <span className="ml-3 text-xl font-semibold text-[#4C9DA8]">
            {studentName}
          </span>
      </div>
      <nav className="flex flex-col space-y-2 pt-2 flex-1">
        <DashboardLink href="/student-portal/dashboard" icon="home" label="Dashboard" />
        <DashboardLink href="/student-portal/profile" icon="user" label="Profile" />
        <DashboardLink href="/student-portal/add-query" icon="add-query" label="Add Query" />
        <DashboardLink href="/student-portal/view-query" icon="view-query" label="View Query" />
        <DashboardLink href="/student-portal/emergency-query" icon="emergency-query" label="Emergency Query" />
      </nav>
      <div className="mt-auto">
        <button
          onClick={handleLogout}
          className="flex items-center w-full p-3 rounded-md text-red-600 hover:bg-red-100 transition-colors duration-200 space-x-3"
        >
          {renderIcon('logout')}
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </div>
  );
}

export default StudentSidebar;

