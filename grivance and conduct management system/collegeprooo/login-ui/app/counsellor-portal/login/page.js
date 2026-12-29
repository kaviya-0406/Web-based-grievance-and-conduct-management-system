"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CounsellorLoginPage() {
  const router = useRouter();

  useEffect(() => {
    // Since there's a unified login at /, we'll redirect from here.
    // In a real scenario, you might have specific counsellor login logic here if needed.
    router.push('/');
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#4C9DA8] text-white text-xl font-bold">
      Redirecting to Login...
    </div>
  );
}
