import {Career_URL, Career_URL_By_Id, Submit_Career_Form_URL} from "../../../urls";

// Get All Careers

export const Get_Career = async () => {
  try {
    const response = await fetch(`${Career_URL}`);
    if (!response.ok) {
      console.error("HTTP error:", response.status, response.statusText);
      throw new Error("Failed to fetch careers");
    }
    const result = await response.json();
    if (result.success) {
      return result;
    } else {
      console.error("Unexpected data format:", result);
      return [];
    }
  } catch (error) {
    console.error("Error fetching careers:", error);
    return [];
  }
};

// Submit Career Form

export const Submit_Career_Form = async (formData) => {
  try {
    const response = await fetch(Submit_Career_Form_URL, {
      method: "POST",
      body: formData, 
    });

    let data = await response.json();

    if (!response.ok) {
      return { success: false, error: data.error };
    }

    return { success: true, data };
  } catch (error) {
    console.error("Error submitting form:", error);
    throw error;
  }
};

// Get Career By Ids

export const Get_Career_By_Id = async (id) => {
  try {
    const response = await fetch(`${Career_URL_By_Id}${id}`);
    if (!response.ok) {
      console.error("HTTP error:", response.status, response.statusText);
      throw new Error("Failed to fetch career");
    }
    const result = await response.json();
    if (result.success) {
      return result;
    } else {
      console.error("Unexpected data format:", result);
    }
  } catch (error) {
    console.error("Error fetching career:", error);
  }
};
