import { useState, useEffect } from "react";
import { AlertCircle, CheckCircle, Loader } from "lucide-react";
import { useVerifyEmailMutation } from "@/redux/api/Auth.api";
import { Link, useNavigate, useParams } from "react-router-dom";

const VerifyEmail = () => {
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const { token } = useParams();
    const navigate = useNavigate();
    const [verifyEmail, { isLoading }] = useVerifyEmailMutation();

    useEffect(() => {
        handleVerification();
    }, []);

    const handleVerification = async () => {
        setError("");
        setSuccess("");

        if (!token) {
            setError("Invalid or missing verification token");
            return;
        }

        try {
            await verifyEmail({ token }).unwrap();
            setSuccess("Email verified successfully! Redirecting to login...");
            
            setTimeout(() => {
                navigate("/login");
            }, 3000);
        } catch (err: any) {
            setError(err?.data?.message || "Failed to verify email");
        }
    };

    return (
        <div className="flex flex-col md:flex-row h-screen">
            {/* Left side - Scrollable */}
            <div className="w-full md:w-1/2 overflow-y-auto">
                <div className="p-5 flex justify-center items-center min-h-full">
                    <div className="max-w-sm flex-col flex gap-6 w-full py-8">
                        {/* Header */}
                        <div className="flex gap-2 items-center text-black text-left">
                            <img src="/common/Logo.svg" alt="Logo" />
                        </div>
                        <div className="text-black text-left">
                            <h1 className="text-4xl font-bold lg:font-semibold mb-2">
                                Verify Email
                            </h1>
                            <p className="text-gray-600">
                                We're verifying your email address...
                            </p>
                        </div>

                        {/* Status Messages */}
                        <div>
                            {isLoading && (
                                <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-3">
                                    <Loader className="w-6 h-6 text-blue-600 animate-spin" />
                                    <div>
                                        <p className="text-sm font-medium text-blue-900">Verifying your email...</p>
                                        <p className="text-xs text-blue-700 mt-1">Please wait a moment</p>
                                    </div>
                                </div>
                            )}

                            {error && (
                                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
                                    <AlertCircle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-sm font-medium text-red-900">Verification Failed</p>
                                        <p className="text-sm text-red-800 mt-1">{error}</p>
                                        <button
                                            onClick={handleVerification}
                                            className="mt-3 text-sm text-red-700 hover:text-red-900 font-medium underline"
                                        >
                                            Try Again
                                        </button>
                                    </div>
                                </div>
                            )}

                            {success && (
                                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
                                    <CheckCircle className="w-6 h-6 text-green-600 shrink-0 mt-0.5" />
                                    <div>
                                        <p className="text-sm font-medium text-green-900">Email Verified!</p>
                                        <p className="text-sm text-green-800 mt-1">{success}</p>
                                    </div>
                                </div>
                            )}

                            {!isLoading && !error && !success && (
                                <div className="mb-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                                    <p className="text-sm text-gray-700">
                                        If you're not automatically redirected, please try clicking the verification link again.
                                    </p>
                                </div>
                            )}

                            <div className="text-center text-sm text-gray-500 mt-8">
                                <Link to="/login" className="text-indigo-600 hover:underline">Back to Login</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right side - Fixed */}
            <div className="hidden w-full md:w-1/2 p-5 bg-linear-to-b from-[#16A0E6] via-[#EC21BB] to-[#FEC629] text-white flex-col items-center justify-center fixed right-0 top-0 h-screen md:flex">
                <h2 className="text-3xl font-bold max-w-md text-center">
                    Almost There!
                </h2>
                <p className="max-w-md text-sm leading-relaxed text-center mt-6">
                    "Just one more step to unlock your BTH account and start your journey with us."
                </p>
            </div>
        </div>
    );
};

export default VerifyEmail;