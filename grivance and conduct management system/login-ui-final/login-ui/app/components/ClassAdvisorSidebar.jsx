"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

function ClassAdvisorSidebar() {
  const router = useRouter();
  const isActive = (href) => router.pathname === href;

  // For debugging: Log localStorage values when sidebar renders
  if (typeof window !== 'undefined') {
    console.log("[ClassAdvisorSidebar] localStorage userId:", localStorage.getItem('userId'));
    console.log("[ClassAdvisorSidebar] localStorage userType:", localStorage.getItem('userType'));
    console.log("[ClassAdvisorSidebar] localStorage userName:", localStorage.getItem('userName'));
  }

  const renderIcon = (iconName) => {
    switch (iconName) {
      case 'home': return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11v10a1 1 0 001 1h3M12 9v11" /></svg>;
      case 'users': return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h2a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h2m0 0l4-4m-4 4l-4-4m4 4v-4m-4-4v-4m-4-4H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2v-3" /></svg>;
      case 'file-text': return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 2H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
      case 'alert-triangle': return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>;
      case 'logout': return <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H5a3 3 0 01-3-3V7a3 3 0 013-3h5a3 3 0 013 3v1" /></svg>;
      case 'user': return <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
      default: return null;
    }
  };

  const DashboardLink = ({ href, icon, label }) => (
    <Link
      href={href}
      className={`flex items-center p-3 rounded-md font-medium transition-colors duration-200 space-x-3
        ${isActive(href) ? 'bg-[#ECBE50] text-[#4C9DA8]' : 'text-white hover:bg-[#397a82]'}`}
    >
      {renderIcon(icon)}
      <span className="text-sm">{label}</span>
    </Link>
  );

  return (
    <div className="w-64 bg-[#4C9DA8] p-4 flex flex-col h-screen shadow-lg flex-shrink-0">
      <nav className="flex flex-col space-y-2 pt-8 flex-1">
        <div className="mb-6 text-center text-white text-2xl font-bold">
          Class Advisor Portal
        </div>
        <DashboardLink href="/class-advisor-portal/dashboard" icon="home" label="Dashboard" />
        <DashboardLink href="/class-advisor-portal/profile" icon="user" label="Profile" />
        <DashboardLink href="/class-advisor-portal/view-students-request" icon="file-text" label="View Students Request" />
        <DashboardLink href="/class-advisor-portal/emergency-query" icon="alert-triangle" label="Emergency Query" />
      </nav>
      <div className="mt-auto">
        <button
          onClick={() => {
            if (window.confirm('Are you sure you want to log out?')) {
              localStorage.removeItem('userId');
              localStorage.removeItem('userType');
              localStorage.removeItem('userName');
              router.push('/');
            }
          }}
          className="flex items-center space-x-3 p-3 rounded-md font-medium transition-colors duration-200 text-white hover:bg-[#397a82] w-full mt-4"
        >
          {renderIcon('logout')}
          <span className="text-sm">Logout</span>
        </button>
      </div>
    </div>
  );
}

export default ClassAdvisorSidebar;
