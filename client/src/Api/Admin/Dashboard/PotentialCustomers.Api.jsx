// apiService.js
import { Get_Potential_Customer } from "../../../urls";

export const fetchPotentialCustomersService = async (DS_Token) => {
  try {
    const response = await fetch(`${Get_Potential_Customer}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DS_Token}`,
      },
    });

    const json = await response.json();

    console.log("Your data is", json.data); // Corrected
    return json.data; // Corrected
  } catch (error) {
    console.error("Failed to fetch potential customers:", error);
    throw error;
  }
};
