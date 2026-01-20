import { useState } from "react";
import { Eye, EyeOff, Lock, Mail, AlertCircle } from "lucide-react";
import { useLoginMutation } from "@/redux/api/Auth.api"; // Adjust path to your authApi
import { useDispatch } from "react-redux";
import { setUser } from "@/redux/slices/User"; // Adjust path to your user slice
import { useNavigate, Link } from "react-router-dom";
const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const dispatch = useDispatch();

  const [login, { isLoading }] = useLoginMutation();
  const handleSubmit = async () => {
    const isValidEmail = (email: string) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    setError("");

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (!isValidEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }
    try {
      const result = await login({ email, password }).unwrap();
      if (!result.user) {
        setError("User data not returned from server");
        return;
      }
      const user = {
        email: result.user.email,
        username: result.user.username,
        
      };
      dispatch(
        setUser({
          user,
          token: result.token,
        })
      );
      // Redirect after login
      navigate("/admin/dashboard");
    } catch (err: any) {
      const detail = err?.data?.detail;

      if (Array.isArray(detail)) {
        // FastAPI validation error
        setError(detail[0]?.msg || "Invalid input");
      } else if (typeof detail === "string") {
        setError(detail);
      } else {
        setError(err?.data?.message || "Login failed");
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className=" flex flex-col md:flex-row max-h-screen items-center justify-between">
      <div className="w-full md:w-1/2 p-5 flex justify-center">
        <div className=" max-w-sm flex-col flex   gap-6">
          {/* Header */}

          <div className="flex gap-2 items-center w-42 text-black  text-left">
            <img src="/Common/Logo_Dark.svg" />

          </div>
          <div className="text-black  text-left">
            <h1 className="text-4xl font-bold lg:font-semibold  mb-2">
              Welcome Back!
            </h1>
            <p className="micorcontent ">
              Sign in to access your dashboard to continue.
            </p>
          </div>

          {/* Form */}
          <div className=" ">
            {error && (
              <div className="mb-6 p-2 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 shrink mt-0.5" />
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            <div className="space-y-6">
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
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                <div className="flex justify-end mt-1">
                  <Link to="/forgot-password" className="text-sm text-indigo-600 hover:text-indigo-500 hover:underline">
                    Forgot Password?
                  </Link>
                </div>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="w-full bg_gradient_single  text-white py-2 rounded-lg font-semibold hover:from-primary/80 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </button>

              <div className="text-center text-sm text-gray-500 mt-4">
                Don't have an account? <Link to="/signup" className="text-indigo-600 hover:underline">Sign up</Link>
              </div>

            </div>
          </div>
        </div>
      </div>
      <div className="hidden w-full md:w-1/2 p-5 isolate_container bg-gradient-to-b from-[#16A0E6] via-[#EC21BB] to-[#FEC629] gap-6 text-white h-screen md:flex flex-col items-center justify-center">
        <h2 className="subheading3 font-bold max-w-md">
          Smarter Document Extraction You Can Trust
        </h2>

        <p className="max-w-md text-sm leading-relaxed">
          “Our extraction pipeline puts accuracy first. Textract handles the
          heavy lifting, while intelligent validation ensures every field is
          reliable. AI steps in only when needed — as a suggestion, never a
          decision — giving teams clarity, control, and complete audit
          confidence.”
        </p>
      </div>
    </div>
  );
};

export default Login;
