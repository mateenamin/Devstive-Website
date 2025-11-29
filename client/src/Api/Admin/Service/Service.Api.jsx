import { Create_Service,Delete_Service,Update_Service } from "../../../urls";
export const createService = async (formData, DS_Token) => {
    try {
      if (!DS_Token) {
        throw new Error("Authentication DS_Token is required")
      }
  
      console.log("Form data is",formData);
      const response = await fetch(Create_Service, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${DS_Token}`,
        },
        body: formData,
      })
  
      const data = await response.json()
  
      if (!response.ok) {
        throw new Error(data.message || "Failed to create service")
      }
  
      return data
    } catch (error) {
      console.error("Error creating service:", error)
      throw error
    }
  }

  export const deleteService = async (projectId, DS_Token) => {
    try {
      const response = await fetch(`${Delete_Service}/${projectId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${DS_Token}`, // Pass Bearer DS_Token
        },
      });
  
      const result = await response.json();
  
      if (!response.ok) {
        throw new Error(result.message || "Failed to delete service");
      }
  
      return result; 
    } catch (error) {
      throw new Error(
        error.message || "An error occurred while deleting the service"
      );
    }
  };

  export const updateService = async (serviceId, formData, DS_Token) => {
    console.log("Form data is",formData);
    try {
      if (!DS_Token) {
        throw new Error("Authentication DS_Token is required")
      }
  
      if (!serviceId) {
        throw new Error("Service ID is required")
      }
  
      const response = await fetch(`${Update_Service}/${serviceId}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${DS_Token}`,
        },
        body: formData,
      })
  
      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.message || "Failed to update service")
      }
  
      const data = await response.json()
      return data
    } catch (error) {
      console.error("Error updating service:", error)
      throw error
    }
  }
  