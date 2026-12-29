"use client";

import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { FiHome, FiUsers, FiLogOut, FiHelpCircle, FiFileText, FiBook, FiShield, FiClipboard } from 'react-icons/fi';

export default function PrincipalSidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const [principalName, setPrincipalName] = useState("Principal");
  const [principalInitial, setPrincipalInitial] = useState("P");

  useEffect(() => {
    const storedUserName = localStorage.getItem('userName');
    if (storedUserName) {
      setPrincipalName(storedUserName);
      setPrincipalInitial(storedUserName.charAt(0).toUpperCase());
    }
  }, []);

  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      localStorage.removeItem('userId');
      localStorage.removeItem('userType');
      localStorage.removeItem('userName');
      router.push('/');
    }
  };

  const navItems = [
    { name: 'Dashboard', href: '/principal-portal/dashboard', icon: FiHome },
    { name: 'Emergency Queries', href: '/principal-portal/emergency-queries', icon: FiHelpCircle },
    { name: 'Unsolved Queries', href: '/principal-portal/unsolved-queries', icon: FiFileText },
    { name: 'Manage Class Advisors', href: '/principal-portal/manage-class-advisors', icon: FiUsers },
    { name: 'Manage Counsellors', href: '/principal-portal/manage-counsellors', icon: FiBook },
    { name: 'Manage Students', href: '/principal-portal/manage-students', icon: FiUsers },
    { name: 'Grievance Reports', href: '/principal-portal/grievance-reports', icon: FiClipboard },
  ];

  return (
    <aside className="w-64 bg-white shadow-md flex flex-col h-full">
      <div className="p-6 border-b border-gray-200 flex items-center">
        <div className="bg-[#4C9DA8] rounded-full w-10 h-10 flex items-center justify-center text-white font-bold text-lg">
          {principalInitial}
        </div>
        <span className="ml-3 text-xl font-semibold text-[#4C9DA8]">
          {principalName} <span className="text-gray-500"> (Principal)</span>
        </span>
      </div>
      <nav className="flex-1 p-4">
        <ul>
          {navItems.map((item) => (
            <li key={item.name} className="mb-2">
              <Link
                href={item.href}
                className={`flex items-center p-3 rounded-md transition-colors duration-200
                  ${pathname === item.href ? 'bg-[#4C9DA8] text-white' : 'text-gray-700 hover:bg-gray-100'}`}
              >
                <item.icon className="mr-3" /> {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="p-4 border-t border-gray-200">
        <button
          onClick={handleLogout}
          className="flex items-center w-full p-3 text-red-600 rounded-md hover:bg-red-100 transition-colors duration-200"
        >
          <FiLogOut className="mr-3" /> Logout
        </button>
      </div>
    </aside>
  );
}
