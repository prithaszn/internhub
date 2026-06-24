import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { FaLinkedin } from "react-icons/fa";
import office from "../assets/office.jpg";

export default function StudentAuth() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden">
      <img
        src={office}
        alt="Students Background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[0px]"></div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md h-auto bg-white/10 backdrop-blur-xl border-4 border-white/30 rounded-3xl pt-12 pb-8 px-8 flex flex-col items-center gap-6 shadow-3xl">
        
        <h2 className="text-3xl font-extrabold text-white text-center mt-4 mb-4">
          Organization Login
        </h2>

        <form className="flex flex-col items-center gap-4 w-full" onSubmit={(e) => e.preventDefault()}>
          
          {/* Username Field with Label */}
          <div className="w-80">
            <label className="block text-white text-sm font-medium mb-1.5 ml-1">EmployeeID / Username</label>
            <div className="relative">
              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
              <input
                type="email"
                
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
              />
            </div>
          </div>

          {/* Password Field with Label */}
          <div className="w-80">
            <label className="block text-white text-sm font-medium mb-1.5 ml-1">Password</label>
            <div className="relative">
              <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
              <input
                type={showPassword ? "text" : "password"}
                
                className="w-full pl-11 pr-12 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition"
              >
                {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-80 py-3 mt-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-lg hover:brightness-110 active:scale-[0.98] transition-all"
          >
            LOGIN
          </button>
        </form>

        {/* Social Login Divider */}
        <div className="flex items-center gap-3 w-80">
          <div className="flex-1 h-px bg-white/20"></div>
          <span className="text-xs text-gray-300 uppercase tracking-widest whitespace-nowrap">
            Or continue with
          </span>
          <div className="flex-1 h-px bg-white/20"></div>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-4 w-80">
          <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/90 hover:bg-white transition-colors">
            <FcGoogle size={20} />
            <span className="font-semibold text-slate-700">Google</span>
          </button>
          <button className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/90 hover:bg-white transition-colors">
            <FaLinkedin size={20} className="text-[#0A66C2]" />
            <span className="font-semibold text-slate-700">LinkedIn</span>
          </button>
        </div>

        {/* Footer */}
        <div className="text-center space-y-2 w-80">
          <Link
            to="/forgot-password"
            className="text-indigo-300 hover:text-white text-sm block"
          >
            Forgot Password?
          </Link>
          <p className="text-gray-300 text-sm">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-white hover:underline underline-offset-4"
            >
              Register Now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}