"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    console.log(email);
    console.log(password);
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
     console.log(data);
      if (response.ok && data.success) {
        localStorage.setItem("userId", data.userId);
        localStorage.setItem("userType", data.userType);
        localStorage.setItem("userName", data.name);

        // Redirect based on userType
        if (data.userType === "student") {
          router.push("/student-portal/dashboard");
        } else if (data.userType === "classAdvisor") {
          router.push("/class-advisor-portal/dashboard");
        } else if (data.userType === "hod") {
          router.push("/hod-portal/dashboard");
        } else if (data.userType === "counsellor") {
          router.push("/counsellor-portal/dashboard");
        } else if (data.userType === "principal") { // Add Principal redirection
          router.push("/principal-portal/dashboard");
        }
      } else {
        setError(data.message || "Login failed. Please try again.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#4C9DA8] relative overflow-hidden">
      {/* Background angled shape */}
      <div className="absolute top-0 left-0 w-full h-full bg-[#ECBE50] clip-path"></div>

      {/* Main container */}
      <div className="relative z-10 w-[900px] h-[500px] bg-[#4C9DA8] rounded-3xl shadow-2xl flex">
        {/* Left Side */}
        <div className="flex-1 flex items-center justify-center text-center text-white p-6">
          <p className="text-lg font-semibold">
            Welcome to,
            <br />
            <span className="text-xl font-bold">
              Kongunadu College of <br />
              Engineering and Technology
            </span>
          </p>
        </div>

        {/* Right Side (Login Form) */}
        <div className="flex-1 flex items-center justify-center">
          <div className="bg-[#ECBE50] rounded-3xl p-8 w-80">
            <h2 className="text-2xl font-bold text-[#4C9DA8] mb-6 text-center">
              Login
            </h2>

            {error && (
              <p className="text-red-500 text-center mb-4">{error}</p>
            )}

            <form onSubmit={handleSubmit}>
              {/* Email */}
              <label className="block text-sm font-semibold text-[#4C9DA8] mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your mail id"
                className="w-full mb-4 p-3 rounded-md border-none outline-none bg-white text-[#4C9DA8]"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              {/* Password */}
              <label className="block text-sm font-semibold text-[#4C9DA8] mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full mb-6 p-3 rounded-md border-none outline-none bg-white text-[#4C9DA8]"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {/* Login Button */}
              <button
                type="submit"
                className="w-full bg-[#4C9DA8] text-white py-3 rounded-md font-semibold hover:opacity-90"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            {/* Signup Link */}
            <p className="text-center text-sm text-[#4C9DA8] mt-4">
              Don’t have an account?
              <Link
                href="/signup-choice"
                className="font-semibold hover:underline ml-1"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
