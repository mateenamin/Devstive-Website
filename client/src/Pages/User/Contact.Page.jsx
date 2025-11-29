import React, { useRef, useEffect } from "react";
import Introduction from "../../Components/User/Contact/Introduction.component";
import Map from "../../Components/User/Contact/Map.component";
import Contact_Form from "../../Components/User/Contact/Contact_Form.component";
import { useLocation } from "react-router-dom";

const Contact = () => {
  const contactFormRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    if (location.state?.scrollToForm && contactFormRef.current) {
      contactFormRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  return (
    <section>
      <Introduction
        scrollToForm={() =>
          contactFormRef.current.scrollIntoView({ behavior: "smooth" })
        }
      />
      <Contact_Form ref={contactFormRef} />
      <Map />
    </section>
  );
};

export default Contact;
