import { useState, useEffect } from "react";
import { FaArrowUp, FaArrowDown } from "react-icons/fa";

const Scroll_Top_Button = () => {
  const [isAtTop, setIsAtTop] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [iconSize, setIconSize] = useState(20); // Default size

  useEffect(() => {
    const handleResize = () => {
      setIconSize(window.innerWidth < 768 ? 10 : 20); // Adjust size based on screen width
    };

    handleResize(); // Set initial size
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

      setIsAtTop(scrollPosition < 100);
      setIsVisible(scrollPosition > 50 || scrollPosition < maxScroll - 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollClick = () => {
    const targetPosition = isAtTop ? document.documentElement.scrollHeight : 0;
    window.scrollTo({ top: targetPosition, behavior: "smooth" });
  };

  return (
    <section className="fixed top-1/2 -translate-y-1/2 right-2 z-50 flex flex-col items-center transition-all duration-300">
      {!isAtTop && (
        <span className="text-gray-400 text-[10px] md:text-sm transition-transform duration-500 h-32 flex flex-col items-center justify-center gap-4">
          <div className="rotate-90">Scroll to Top</div>
          
        </span>
      )}

      <button
        onClick={handleScrollClick}
        className={`bg-primary_black text-white p-1.5 md:p-3 rounded-full shadow-lg transition-transform duration-500 ${
          isAtTop ? "rotate-0" : "rotate-360"
        }`}
      >
        {isAtTop ? <FaArrowDown size={iconSize} /> : <FaArrowUp size={iconSize} />}
      </button>

      {isAtTop && (
        <span className="text-gray-400 text-[10px] md:text-sm transition-transform duration-500 h-32 flex flex-col items-center justify-center gap-4">
          <div className="rotate-90">Scroll to Bottom</div>
         
        </span>
      )}
    </section>
  );
};

export default Scroll_Top_Button;
