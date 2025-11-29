import Visionimg from "/User/About/Vision.png";
import Missionimg from "/User/About/Mission.png";
import "aos/dist/aos.css";
import AOS from "aos";
import { useEffect } from "react";

const Mission_Vision = () => {
    useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <>
      <section className="flex-col paddingtop w-full">
        {/* Vision Section */}
        <div className="flex w-full flex-col md:flex-row">
          <div className="w-full md:w-1/2 h-auto">
            <img
              src={Visionimg}
              alt="Vision"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="bg-black text-white flex items-center w-full  md:w-1/2 h-auto">
            <div className="flex-col isolate_container">
              <h2 className="heading  mb-4 text-center " data-aos="fade-up">Our Vision</h2>
              <p className="content text-justify " data-aos="fade-up">
                We aim to empower businesses by delivering innovative,
                high-quality digital solutions that simplify complex problems
                and foster meaningful connections between brands and their
                audiences.
              </p>
            </div>
          </div>
        </div>

        {/* Mission Section */}

        <div className="flex w-full flex-col-reverse md:flex-row">
          <div className="bg-black text-white flex items-center w-full  md:w-1/2 h-auto">
            <div className="flex-col isolate_container " >
              <h2 className="heading  mb-4 text-center " data-aos="fade-up">Our Mission</h2>
              <p className="content text-justify " data-aos="fade-up">
                Our mission is simple: to help our clients succeed by providing
                cutting-edge, user-friendly design and development solutions
                tailored to their needs. We believe in creating products that
                are not only visually appealing but also deliver exceptional
                user experiences, driving long-term growth and success.
              </p>
            </div>
          </div>
          <div className="w-full md:w-1/2 h-auto">
            <img
              src={Missionimg}
              alt="Vision"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </>
  );
};
export default Mission_Vision;
