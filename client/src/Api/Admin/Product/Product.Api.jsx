import { Get_Project, Add_Project } from "../../../urls";

export const fetchProducts = async () => {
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

export const createProduct = async (formData, DS_Token) => {
  try {
    formData.append("type", "product");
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

export default createProduct;
