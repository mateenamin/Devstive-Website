import { Get_Project,Add_Project,Delete_Project,Update_Project} from "../../../urls";

export const Project_Get = async () => {
  try {
    // Append query parameter type=project to the URL
    const url = `${Get_Project}?type=project`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to fetch projects");
    }
    const data = await response.json();

    return data.portfolios || []; // Return the projects array
  } catch (error) {
    console.error("Error fetching projects:", error);
    return [];
  }
};

export const createProject = async (formData, DS_Token) => {
  try {
    // Append the type field with value "project" to formData
    formData.append("type", "project");
    
    const response = await fetch(`${Add_Project}`, {
      method: "POST",
      body: formData,
      headers: {
        Authorization: `Bearer ${DS_Token}`, // Pass Bearer DS_Token
      },
    });

    // Check if response is not ok and extract error message
    if (!response.ok) {
      const errorData = await response.json(); // Parse response body
      throw new Error(errorData.message || "An error occurred");
    }

    // Return the response data
    const responseData = await response.json();
    return responseData;
  } catch (error) {
    // Propagate the error to the caller
    throw new Error(error.message || "Something went wrong");
  }
};

  export const deleteProject = async (projectId, DS_Token) => {
    try {
      const response = await fetch(`${Delete_Project}/${projectId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${DS_Token}`, // Pass Bearer DS_Token
        },
      });
  
      const result = await response.json();
  
      if (!response.ok) {
        throw new Error(result.message || "Failed to delete product");
      }
  
      return result; // Return the result so the caller can handle it
    } catch (error) {
      throw new Error(
        error.message || "An error occurred while deleting the product"
      );
    }
  };

  export const updateProject = async (data, DS_Token,project_id) => {
    try {
      const response = await fetch(`${Update_Project}/${project_id}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${DS_Token}`,

        },
        body: data, // FormData is passed directly
      });
  
      if (!response.ok) {
        const errorData = await response.json();
        throw errorData;
      }
  
      const result = await response.json();
      return result;
    } catch (error) {
      console.error("Error updating project:", error);
      throw error || { message: "Failed to update project" };
    }
  };
  