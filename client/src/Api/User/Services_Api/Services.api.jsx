import { Get_Services, Get_Services_By_Category_Id, Get_Service_By_Id } from "../../../urls";

// Get_Service

export const Get_Service_Api = async () => {
  try {
    const response = await fetch(Get_Services);
    if (!response.ok) {
      throw new Error("Failed to fetch services");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching services:", error);
    return []; 
  }
};





// Get_Service_By_Category_Id

export const Get_Services_Api_By_Category_Id = async (id) => {
  try {
    const response = await fetch(`${Get_Services_By_Category_Id}${id}`);
    if (!response.ok) {
      throw new Error("Failed to fetch services");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching services:", error);
    return []; 
  }
};



// Get_Service_By_Id

export const Get_Service_Api_By_Id = async (id) => {
  try {
    const response = await fetch(`${Get_Service_By_Id}${id}`);
    if (!response.ok) {
      throw new Error("Failed to fetch service");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching service:", error);
    return []; 
  }
};

