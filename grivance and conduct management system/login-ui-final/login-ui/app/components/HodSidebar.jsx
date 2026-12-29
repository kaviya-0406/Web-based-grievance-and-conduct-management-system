import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { FiHome, FiUsers, FiLogOut, FiBriefcase, FiBookOpen } from 'react-icons/fi'; // Added FiBriefcase for manage counsellors

function HodSidebar() {
  const router = useRouter();
  const isActive = (href) => router.pathname === href;

  const [hodName, setHodName] = useState("HOD");
  const [hodInitial, setHodInitial] = useState("H");

  useEffect(() => {
    const storedUserName = localStorage.getItem('userName');
    if (storedUserName) {
      setHodName(storedUserName);
      setHodInitial(storedUserName.charAt(0).toUpperCase());
    }
  }, []);

  const renderIcon = (iconName) => {
    switch (iconName) {
      case 'home': return <FiHome className="mr-3" />;
      case 'users': return <FiUsers className="mr-3" />;
      case 'briefcase': return <FiBriefcase className="mr-3" />; // Icon for Manage Counsellors
      case 'book-open': return <FiBookOpen className="mr-3" />;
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
            {hodInitial}
          </div>
          <span className="ml-3 text-xl font-semibold text-[#4C9DA8]">
            {hodName}
          </span>
      </div>
      <nav className="flex flex-col space-y-2 pt-2 flex-1">
        <DashboardLink href="/hod-portal/dashboard" icon="home" label="Dashboard" />
        <DashboardLink href="/hod-portal/manage-class-advisors" icon="users" label="Manage Class Advisors" />
        <DashboardLink href="/hod-portal/manage-counsellors" icon="briefcase" label="Manage Counsellors" />
        <DashboardLink href="/hod-portal/student-queries" icon="book-open" label="Student Queries" />
        {/* Add more links here as needed */}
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

export default HodSidebar;
