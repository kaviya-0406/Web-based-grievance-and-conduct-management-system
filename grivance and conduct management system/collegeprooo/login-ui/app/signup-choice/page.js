"use client";

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SignupChoicePage() {
  const router = useRouter();
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#4C9DA8] relative overflow-hidden">
      {/* Background angled shape */}
      <div className="absolute top-0 left-0 w-full h-full bg-[#ECBE50] clip-path"></div>

      {/* Main container */}
      <div className="relative z-10 w-[900px] h-[500px] bg-[#4C9DA8] rounded-3xl shadow-2xl flex items-center justify-center">
        <div className="bg-[#ECBE50] rounded-3xl p-8 w-96 text-center">
          <h2 className="text-2xl font-bold text-[#4C9DA8] mb-6">Sign Up As:</h2>
          <div className="space-y-4">
            <Link href="/student-portal/register" className="block w-full bg-[#4C9DA8] text-white py-3 rounded-md font-semibold hover:opacity-90 hover:bg-[#ECBE50] hover:text-[#4C9DA8] hover:border-2 hover:border-[#4C9DA8] transition">
              Student
            </Link>
            <Link href="/class-advisor-portal/register" className="block w-full bg-[#4C9DA8] text-white py-3 rounded-md font-semibold hover:opacity-90 hover:bg-[#ECBE50] hover:text-[#4C9DA8] hover:border-2 hover:border-[#4C9DA8] transition">
              Class Advisor
            </Link>
            <Link href="/counsellor-registration" className="block w-full bg-[#4C9DA8] text-white py-3 rounded-md font-semibold hover:opacity-90 hover:bg-[#ECBE50] hover:text-[#4C9DA8] hover:border-2 hover:border-[#4C9DA8] transition">
              Counsellor
            </Link>
            <button
              onClick={() => router.push('/')}
              className="w-48 bg-[#4C9DA8] text-white py-3 rounded-md font-semibold hover:opacity-90 transition mx-auto"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
