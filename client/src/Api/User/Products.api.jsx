import { Get_Project } from "../../urls";

export const Products_Get = async () => {
  try {
    // Append query parameter type=product to the URL
    const url = `${Get_Project}?type=product`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    const data = await response.json();

    return data.portfolios || []; // Return the products array
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};