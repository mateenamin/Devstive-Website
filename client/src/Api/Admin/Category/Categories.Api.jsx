// Update your fetchCategoriesById function to better handle the API response:

import { Get_Category,Create_Category, Delete_Category,Update_Category } from "../../../urls";

export const fetchCategoriesById = async (categoryId) => {
  try {
    console.log(
      `Fetching category with ID: ${categoryId} from ${Get_Category}${categoryId}`
    );
    const response = await fetch(`${Get_Category}/${categoryId}`);

    if (!response.ok) {
      throw new Error(
        `Failed to fetch categories: ${response.status} ${response.statusText}`
      );
    }

    const result = await response.json();
    console.log("API response for category:", result);

    if (result.success) {
      // Handle different response formats
      if (Array.isArray(result.data)) {
        return result.data;
      } else if (result.data && typeof result.data === "object") {
        // If it's a single object, return it as an array
        return [result.data];
      }
    }

    // If we reach here, something is wrong with the response format
    console.error("Unexpected API response format:", result);
    return [];
  } catch (error) {
    console.error("Error fetching category:", error);
    return [];
  }
};

export const createCategory = async (categoryData, DS_Token) => {
  const formData = new FormData();

  // Append category data to FormData
  formData.append("name", categoryData.name);
  formData.append("description", categoryData.description);
  formData.append("icon", categoryData.logo); // Append the image file

  try {
    const response = await fetch(`${Create_Category}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${DS_Token}`, // Include the DS_Token in the request
      },
      body: formData,
    });

    const result = await response.json();

    if (!response.ok) {
      // Throw an error if the response is not ok
      throw new Error(result.message || "Failed to add category");
    }

    return result; // Return the result if successful
  } catch (error) {
    throw new Error(error.message || "Network error");
  }
};

export const deleteCategory = async (categoryId, DS_Token) => {
  try {
    const response = await fetch(`${Delete_Category}/${categoryId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DS_Token}`, // Pass Bearer DS_Token
      },
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to delete category");
    }

    return result; // Return the result so the caller can handle it
  } catch (error) {
    throw new Error(
      error.message || "An error occurred while deleting the category"
    );
  }
};


export const updateCategory = async (categoryId, data, DS_Token) => {
  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("description", data.description);

  if (data.icon?.file) {
    formData.append("icon", data.icon.file);
  }

  console.log(formData);
  try {
    const response = await fetch(`${Update_Category}/${categoryId}`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${DS_Token}`, // Bearer DS_Token for authentication
      },
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json(); // Parse error details if available
      throw new Error(errorData?.message || "Failed to update category");
    }

    const result = await response.json(); // Assuming the API returns the updated category
    return result;
  } catch (error) {
    console.error("Error updating category:", error.message);
    throw error;
  }
};


