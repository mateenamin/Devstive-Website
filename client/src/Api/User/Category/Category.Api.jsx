import { Get_Category } from "../../../urls";

// Get_Category

export const Get_Category_Api = async () => {
  try {
    const response = await fetch(Get_Category);
    if (!response.ok) {
      throw new Error("Failed to fetch categories");
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching categories:", error);
    return null; 
  }
};
