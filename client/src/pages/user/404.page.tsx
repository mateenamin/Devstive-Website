import img from "@/assets/common/404.json"
import Lottie from "lottie-react";
const NotFound: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <Lottie animationData={img} loop={true} className="w-2/3 h-2/3" />

      <button className="heading font-extrabold tracking-tight bg-gradient-to-r from-[#a795ff] via-[#854ffb] to-indigo-500 hover:from-[#854ffb] hover:via-indigo-500 hover:to-[#a795ff] hover:shadow-2xl shadow-lg text-white transition duration-300 ease-in-out p-2 px-6 rounded-lg"><a href="/" className="">Go Back </a> </button>
    </div>
  );
}
export default NotFound;