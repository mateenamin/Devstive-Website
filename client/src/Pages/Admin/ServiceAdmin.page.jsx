import ServiceTable from "../../Components/Admin/Services/Service.component";
import AddMenu from "../../Components/Common/Admin/AddMenu.component";

import ServiceModal from "../../Modals/Admin/Services/AddService.Modal";
import { Get_Service_Api } from "../../Api/User/Services_Api/Services.api";
import { deleteService } from "../../Api/Admin/Service/Service.Api";
import { useState, useEffect } from "react";
import Loader from "../../Components/Common/Loader.common";
import { toast } from "react-toastify";
import { fetchUserPermissions } from "../../Redux/reducers/User_Role_Slice";
import { useDispatch, useSelector } from "react-redux";

const ServiceAdmin = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const DS_Token = localStorage.getItem("DS_Token");
  const dispatch = useDispatch();
    const { permissions, isLoading, error } = useSelector(
      (state) => state.userPermissions
    );

  const getServices = async () => {
    setLoading(true);
    try {
      const fetchedServices = await Get_Service_Api();
      setServices(fetchedServices);
      console.log("Fetched services are",fetchedServices);
    } catch (error) {
      toast.error("Failed to fetch services");
    }
    setLoading(false);
  };
  useEffect(() => {
    getServices();
  }, []);

  
  useEffect(() => {
    dispatch(fetchUserPermissions());
  }, [dispatch]);


  useEffect(() => {
    dispatch(fetchUserPermissions());
  }, [dispatch]);

    const handleDeleteService = async (serviceId) => {
      setIsDeleting(true);
      try {
        await deleteService(serviceId, DS_Token); // Call the API
        setServices((prevServices) =>
          prevServices.filter((service) => service._id !== serviceId)
        );
        toast.success("Service deleted successfully");
      } catch (error) {
        toast.error(error.message || "Failed to delete service");
      } finally {
        setIsDeleting(false);
      }
    };

    if (loading || isLoading) {
      return <Loader />;
    }
  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <AddMenu
        Title={"Service"}
        description={
          "Start by stocking your store with products your customers will love"
        }
        buttontext={"Add Service"}
        ModelUrl={ServiceModal}
        fetchApi={getServices}
        resource="services"
      /> 
      {/* Pass categories and onDeleteCategory as props */}
      <ServiceTable
        service={services}
        onDeleteService={handleDeleteService}
        onDelete={isDeleting}
        fetchServices={getServices}
        permissions={permissions}
      />
    </>
  );
};

export default ServiceAdmin;
