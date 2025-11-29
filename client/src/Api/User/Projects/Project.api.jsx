import { Get_Project } from "../../../urls";

export const fetchProjects = async () => {
  try {
    // Define URL with query parameter
    const url = `${Get_Project}?type=project`;
    
    // Use the url variable in the fetch call
    const response = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Check if API response is successful
    if (data.success) {
      return data.portfolios; // Return the project list
    } else {
      throw new Error("Failed to fetch projects");
    }
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
};