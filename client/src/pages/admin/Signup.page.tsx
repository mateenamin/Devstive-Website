import { useState } from "react";
import { Eye, EyeOff, Lock, Mail, User, AlertCircle } from "lucide-react";
import { useSignupMutation } from "@/redux/api/Auth.api";
import { useNavigate } from "react-router-dom";
import CustomDropdown from "@/components/user/common/CustomDropdown"; // Adjust path

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [contact, setContact] = useState("");
  const [address, setAddress] = useState("");
  const [role, setRole] = useState("investor");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  // For dropdown open state
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const navigate = useNavigate();
  const [signup, { isLoading }] = useSignupMutation();

  // Dropdown handlers
  const handleDropdownChange = (name: string, value: string) => {
    if (name === "role") setRole(value);
    setDropdownOpen(false); 
  };

  const handleDropdownToggle = (name: string) => {
    if (name === "role") setDropdownOpen(!dropdownOpen);
  };

  const handleSubmit = async () => {
    const isValidEmail = (email: string) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    setError("");

    if (!username || !email || !password || !contact) {
      setError("Please fill in all fields");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    try {
      await signup({ username, email, password, contact, address, role }).unwrap();
      navigate("/login");
    } catch (err: any) {
      const detail = err?.data?.detail;
      if (Array.isArray(detail)) {
        setError(detail[0]?.msg || "Invalid input");
      } else if (typeof detail === "string") {
        setError(detail);
      } else {
        setError(err?.data?.message || "Signup failed");
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="flex flex-col md:flex-row h-screen">
      {/* Left side - Scrollable */}
      <div className="w-full md:w-1/2 overflow-y-auto">
        <div className="p-5 flex justify-center min-h-full">
          <div className="max-w-sm flex-col flex gap-6 py-8">
            {/* Header */}
            <div className="flex gap-2 items-center w-42 text-black text-left">
              <img src="/Common/Logo_Dark.svg" alt="Logo" />
            </div>
            <div className="text-black text-left">
              <h1 className="text-4xl font-bold lg:font-semibold mb-2">
                Create an Account
              </h1>
              <p className="text-gray-600">Sign up to get started with BTH.</p>
            </div>

            {/* Form */}
            <div>
              {error && (
                <div className="mb-6 p-2 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}

              <div className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="w-full pl-11 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                      placeholder="Username"
                      disabled={isLoading}
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="w-full pl-11 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                      placeholder="you@example.com"
                      disabled={isLoading}
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="w-full pl-11 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                      placeholder="••••••••"
                      disabled={isLoading}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      disabled={isLoading}
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                {/* Contact */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="w-full pl-11 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                      placeholder="Contact Number"
                      disabled={isLoading}
                    />
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      onKeyPress={handleKeyPress}
                      className="w-full pl-11 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                      placeholder="Address"
                      disabled={isLoading}
                    />
                  </div>
                </div>

                {/* Role Dropdown using CustomDropdown */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2 cap">
                    Role
                  </label>
                  <CustomDropdown
                    name="role"
                    placeholder="Select Role"
                    options={["investor", "seller"]}
                    value={role}
                    onChange={handleDropdownChange}
                    isOpen={dropdownOpen}
                    onToggle={handleDropdownToggle}
                  />
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-[#16A0E6] via-[#EC21BB] to-[#FEC629] text-white py-2 rounded-lg font-semibold hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Creating Account..." : "Sign Up"}
                </button>

                <div className="text-center text-sm text-gray-500 mt-4">
                  Already have an account?{" "}
                  <a href="/login" className="text-indigo-600 hover:underline">
                    Log in
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Fixed */}
      <div className="hidden w-full md:w-1/2 p-5 bg-gradient-to-b from-[#16A0E6] via-[#EC21BB] to-[#FEC629] text-white flex-col items-center justify-center fixed right-0 top-0 h-screen md:flex">
        <h2 className="text-3xl font-bold max-w-md text-center">Join BTH Today</h2>
        <p className="max-w-md text-sm leading-relaxed text-center mt-6">
          "Experience the future of business transactions with our secure and reliable platform."
        </p>
      </div>
    </div>
  );
};

export default Signup;
