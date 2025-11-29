import Pageimg from "/Common/404.svg";
import { useNavigate } from "react-router-dom"; // Import useNavigate

const Page_404 = () => {
  const navigate = useNavigate(); // Initialize the navigate function

  return (
    <div
      className=" w-full h-screen bg-gray-100"
      style={{
        backgroundImage: `url(${Pageimg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
    </div>
  );
};

export default Page_404;
