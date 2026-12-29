
export default function LoginPage() {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B3553] relative overflow-hidden">
        {/* Background angled shape */}
        <div className="absolute top-0 left-0 w-full h-full bg-[#B5862D] clip-path"></div>
  
        {/* Main container */}
        <div className="relative z-10 w-[900px] h-[500px] bg-[#0B3553] rounded-3xl shadow-2xl flex">
          
          {/* Left Side */}
          <div className="flex-1 flex items-center justify-center text-center text-white p-6">
            <p className="text-lg font-semibold">
              Welcome to,<br />
              <span className="text-xl font-bold">
                Kongunadu college of <br />
                Engineering and Technology
              </span>
            </p>
          </div>
  
          {/* Right Side (Login Form) */}
          <div className="flex-1 flex items-center justify-center">
            <div className="bg-[#B5862D] rounded-3xl p-8 w-80">
              <h2 className="text-2xl font-bold text-[#0B3553] mb-6 text-center">
                Login
              </h2>
  
              {/* Email */}
              <label className="block text-sm font-semibold text-[#0B3553] mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your mail id"
                className="w-full mb-4 p-3 rounded-md border-none outline-none bg-white text-[#0B3553]"
              />
  
              {/* Password */}
              <label className="block text-sm font-semibold text-[#0B3553] mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full mb-6 p-3 rounded-md border-none outline-none bg-white text-[#0B3553]"
              />
  
              {/* Login Button */}
              <button className="w-full bg-[#0B3553] text-white py-3 rounded-md font-semibold hover:opacity-90">
                Login
              </button>
  
              {/* Signup Link */}
              <p className="text-center text-sm text-[#0B3553] mt-4">
                Don’t you have an Account?
                <a href="#" className="font-semibold hover:underline ml-1">
                  Sign up
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  
  
  