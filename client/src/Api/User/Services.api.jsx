import { Get_Services } from "../../urls";

export const Services_Get = async () => {
  try {
    const response = await fetch(`${Get_Services}`, {
      method: "GET",
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const json = await await response.json();
    console.log("services: ", json)
    return json.data;
  } catch (error) {
    console.error("Failed to fetch users:", error);
    throw error;
  }
};