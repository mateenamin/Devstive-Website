
import { CircleArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Arrow_Btn = ({ isProductDetailPage }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    isProductDetailPage? navigate("/contact") :
    navigate("/services", { state: { scrollToForm: true } });
  };

  return (
    <section>
      <button
        onClick={handleClick}
        className="content bg-primary hover:bg-bggray border-2 border-primary hover:text-primary text-white  flex items-center justify-center px-6 py-3 sm:px-8 sm:py-4 rounded-full gap-4 md:gap-6 w-full sm:w-auto transition-all duration-300 ease-in-out"
      >
        {isProductDetailPage? "Contact Us" : "What We Do"}
        <CircleArrowRight
          color="#fc894f"
          fill="#f2f2f2"
          strokeWidth={1}
          className="scale-125"
        />
      </button>
    </section>
  );
};

export default Arrow_Btn;
// 
//       Developed by: Faizan Ahmad
//       Designation: Senior Developer
//       Email: faizana22333@gmail.com
//       © 2025 Digital Stationz. All rights reserved.
// 