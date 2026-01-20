
import { useState } from "react";
import { Mail, AlertCircle, ArrowLeft } from "lucide-react";
import { useForgotPasswordMutation } from "@/redux/api/Auth.api";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

    const handleSubmit = async () => {
        const isValidEmail = (email: string) =>
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        setError("");
        setSuccess("");

        if (!email) {
            setError("Please enter your email address");
            return;
        }

        if (!isValidEmail(email)) {
            setError("Please enter a valid email address");
            return;
        }

        try {
            await forgotPassword({ email }).unwrap();
            setSuccess("If an account exists with this email, a password reset link has been sent.");
            setEmail("");
        } catch (err: any) {
            // For security, checking specific error messages might reveal user existence, 
            // but for UX we display what the server sends or a generic message.
            setError(err?.data?.message || "Failed to process request");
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
                            Forgot Password?
                        </h1>
                        <p className="micorcontent">
                            Enter your email to receive a password reset link.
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
                                        className="w-full pl-11 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                                        placeholder="you@example.com"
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
                                {isLoading ? "Sending..." : "Send Reset Link"}
                            </button>

                            <div className="text-center text-sm text-gray-500 mt-4">
                                <Link to="/login" className="flex items-center justify-center gap-2 text-indigo-600 hover:underline">
                                    <ArrowLeft className="w-4 h-4" /> Back to Login
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hidden w-full md:w-1/2 p-5 isolate_container bg-gradient-to-b from-[#16A0E6] via-[#EC21BB] to-[#FEC629] gap-6 text-white h-screen md:flex flex-col items-center justify-center">
                <h2 className="subheading3 font-bold max-w-md">
                    Secure Account Recovery
                </h2>
                <p className="max-w-md text-sm leading-relaxed">
                    “We prioritize your security. Quickly recover access to your account and get back to business.”
                </p>
            </div>
        </div>
    );
};

export default ForgotPassword;
