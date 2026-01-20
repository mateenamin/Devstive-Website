
import { useState } from "react";
import { Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useResetPasswordMutation } from "@/redux/api/Auth.api";
import { Link, useNavigate, useParams } from "react-router-dom";

const ResetPassword = () => {
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const { token } = useParams();
    const navigate = useNavigate();

    const [resetPassword, { isLoading }] = useResetPasswordMutation();

    const handleSubmit = async () => {
        setError("");
        setSuccess("");

        if (!password || !confirmPassword) {
            setError("Please fill in all fields");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        if (!token) {
            setError("Invalid or missing reset token");
            return;
        }

        try {
            await resetPassword({ token, password }).unwrap();
            setSuccess("Password reset successfully. Redirecting to login...");
            setTimeout(() => {
                navigate("/login");
            }, 3000);
        } catch (err: any) {
            setError(err?.data?.message || "Failed to reset password");
        }
    };

    return (
        <div className="flex flex-col md:flex-row max-h-screen items-center justify-between">
            <div className="w-full md:w-1/2 p-5 flex justify-center">
                <div className="max-w-sm flex-col flex gap-6 w-full">
                    {/* Header */}
                    <div className="flex gap-2 items-center text-black text-left">
                        <img src="/common/Logo.svg" alt="Logo" />
                    </div>
                    <div className="text-black text-left">
                        <h1 className="text-4xl font-bold lg:font-semibold mb-2">
                            Reset Password
                        </h1>
                        <p className="micorcontent">
                            Enter your new password below.
                        </p>
                    </div>

                    {/* Form */}
                    <div>
                        {error && (
                            <div className="mb-6 p-2 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                                <AlertCircle className="w-5 h-5 text-red-600 shrink mt-0.5" />
                                <p className="text-sm text-red-800">{error}</p>
                            </div>
                        )}
                        {success && (
                            <div className="mb-6 p-2 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                                <div className="w-5 h-5 text-green-600 shrink mt-0.5">✓</div>
                                <p className="text-sm text-green-800">{success}</p>
                            </div>
                        )}

                        <div className="space-y-6">
                            {/* New Password */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    New Password
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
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

                            {/* Confirm Password */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Confirm Password
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="w-full pl-11 pr-12 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                                        placeholder="••••••••"
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            {/* Submit Button */}
                            <button
                                onClick={handleSubmit}
                                disabled={isLoading}
                                className="w-full bg_gradient_single text-white py-2 rounded-lg font-semibold hover:from-primary/80 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? "Resetting..." : "Reset Password"}
                            </button>

                            <div className="text-center text-sm text-gray-500 mt-4">
                                <Link to="/login" className="text-indigo-600 hover:underline">Back to Login</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hidden w-full md:w-1/2 p-5 isolate_container bg-gradient-to-b from-[#16A0E6] via-[#EC21BB] to-[#FEC629] gap-6 text-white h-screen md:flex flex-col items-center justify-center">
                <h2 className="subheading3 font-bold max-w-md">
                    Fresh Start
                </h2>
                <p className="max-w-md text-sm leading-relaxed">
                    “Set a new password and regain control of your account securely.”
                </p>
            </div>
        </div>
    );
};

export default ResetPassword;
