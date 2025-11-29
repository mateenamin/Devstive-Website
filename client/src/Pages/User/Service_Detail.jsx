import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

// component
import Introduction from "../../Components/User/Service_Detail/Introduction.component";
import About_Services from "../../Components/User/Service_Detail/About_Services.component";
import Benefits from "../../Components/User/Service_Detail/Benefits.component";
import Contact_Section from "../../Components/User/Common/Contact_Section.component";

// Api

import { Get_Service_Api_By_Id } from "../../Api/User/Services_Api/Services.api";

const Service_Detail = () => {
  const [service, setService] = useState({});

  const { id } = useParams();

  //  Get Service by id

  useEffect(() => {
    const Get_Service_By_Id = async () => {
      const service = await Get_Service_Api_By_Id(id);
      console.log("Single Service Api result", service);
      setService(service || {});
    };

    Get_Service_By_Id();
  }, [id]);

  return (
    <>
      <Introduction service={service}/>
      <About_Services />
      <Benefits />
      <Contact_Section />
    </>
  );
};

export default Service_Detail;
