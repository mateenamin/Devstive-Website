//Exclusive Components
import Introduction from "../../Components/User/About/Introduction.component";
import Mission_Vision from "../../Components/User/About/Mission_Vision.component";
import Values_Slider from "../../Components/User/About/Values_Slider.component";

//Common Components
import Contact_Section from "../../Components/User/Common/Contact_Section.component";

const About = () => {
  return (
    <>
      <div className="overflow-y-hidden">
        <Introduction />
        <Mission_Vision />
        <Values_Slider />
        <Contact_Section />
      </div>
    </>
  );
};

export default About;
