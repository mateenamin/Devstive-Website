import { Delete_Project } from "../../../urls";

export const deleteProduct = async (productId, DS_Token) => {
  try {
    const response = await fetch(`${Delete_Project}/${productId}`, {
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
