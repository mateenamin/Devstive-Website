import { Get_Portfolio } from "../../urls";

export const Portfolio_Get = async () => {
  try {
    // Use the correct API URL
    const response = await fetch(`${Get_Portfolio}`, {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }


    const json = await response.json();
    return json;
  } catch (error) {
    console.error("Failed to fetch users:", error);
    throw error;
  }
};