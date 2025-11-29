
import Arrow_Btn from "./Arrow_Btn.component";
import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect } from "react";

const Content_Section = ({isProductDetailPage = false}) => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
  return (
    <section className="flex flex-col bg-bggray w-full overflow-hidden">
      {/* Top Section */}
      <div
        data-aos="fade-down"
        className="flex flex-col-reverse md:flex-row w-full items-start justify-end gap-6 md:gap-4 paddingtop"
      >
        <p className="minicontent sm:max-w-[80%] md:max-w-[50%] lg:max-w-[25%] text-center md:text-right text-gray-500">
          Looking to make your marks? We’ll help you turn your project into a
          success story.
        </p>
        <div className="w-[40%] md:w-[20%] border-t-2 text-gray-400 mt-2.5"></div>
      </div>

      {/* Heading Section */}
      <div
        data-aos="fade-up"
        className="w-full flex flex-col space-y-12 justify-center items-center text-center isolate_container"
      >
        <div>
          <h2 className="heading font-semibold">
            <span className="text-primary">Ready to make a real</span>
          </h2>
          <h2 className="heading font-semibold">
            <span className="text-primary">impact</span> -Togather
          </h2>
        </div>

        {/* Button Section */}
        <Arrow_Btn isProductDetailPage={isProductDetailPage} />
      </div>
    </section>
  );
};

export default Content_Section;
