
// common-components
import Contact_Section from "../../Components/User/Common/Contact_Section.component";

// component
import Introduction from "../../Components/User/Career/Introduction.component";
import Jobs from "../../Components/User/Career/Jobs.component";


const Career = () => {
  return (
    <>
      <section>
        <Introduction />
        <Jobs />
        <Contact_Section />
      </section>
    </>
  );
};

export default Career;
