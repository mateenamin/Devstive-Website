import React, { useState, useEffect } from "react";
import { toast } from "react-toastify"; // Import toast for notifications
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../Redux/reducers/Auth_Slice.js";
import { useNavigate } from "react-router-dom";
// import Forgot_Password_Modal from "../../Modals/Admin/Forget_Password/Forgot_Password.Modal.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login_Page = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const dispatch = useDispatch();
  const { loading, error, isAuthenticated } = useSelector(
    (state) => state.auth
  );
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/admin");
    }
  }, [isAuthenticated, navigate]);

  const onLogin = async (data) => {
    try {
      const resultAction = await dispatch(login(data));

      if (login.fulfilled.match(resultAction)) {
        navigate("/admin"); // Redirect on successful login
      } else {
        const errorMessage =
          resultAction.payload?.message || "Invalid credentials";
        toast.error(errorMessage); // Show error notification
      }
    } catch (error) {
      toast.error("Login failed: " + (error.message || "Unknown error"));
    }
  };

  return (
    <div
      className="flex h-screen w-full bg-cover bg-center"
      style={{ backgroundImage: "url('/Admin/login-img.png')" }}
    >
      <ToastContainer position="top-center" autoClose={3000} />
      <div className="flex flex-col gap-y-6 w-full md:w-[400px] bg-white/10 p-10 justify-center border-r border-primary">
        <div>
          <img src="/Common/WhiteLogo.svg" />
        </div>
        <form onSubmit={handleSubmit(onLogin)} className="text-white">
          <div className="relative mb-5">
            <input
              type="text"
              {...register("username", { required: true })}
              placeholder="username"
              required
              className="w-full py-3 pl-3 bg-transparent border-b border-white placeholder-white outline-none pr-8"
            />
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
          </div>
          <div className="relative mb-5">
            <input
              type={showPassword ? "text" : "password"}
              {...register("password", { required: true })}
              placeholder="Password"
              required
              className="w-full pl-3 py-3 bg-transparent border-b border-white placeholder-white outline-none pr-8"
            />
            <div
              className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {showPassword ? (
                  <>
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </>
                ) : (
                  <>
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </>
                )}
              </svg>
            </div>
          </div>
          <div className="text-right mb-4">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="text-sm text-white hover:underline"
            >
              Forget Password?
            </button>
          </div>
          <button
            type="submit"
            className="bg-[#ff7a3d] hover:bg-[#ff6a25] w-full py-3.5 font-bold text-sm tracking-wide mt-5 rounded transition-colors duration-300"
            disabled={loading}
          >
            {loading ? "LOGGING IN..." : "LOGIN"}
          </button>
        </form>
      </div>
      {/* <Forgot_Password_Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} /> */}
    </div>
  );
};

export default Login_Page;
