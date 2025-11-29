import { getUsers } from "../../../temp_url";
export const fetchUsersApi = async (DS_Token) => {
  try {
    const response = await fetch(`${getUsers}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${DS_Token}`,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const json = await response.json();
    return json.data; // Return the users' data from the API response
  } catch (error) {
    console.error("Failed to fetch users:", error);
    throw error; // Propagate the error to the caller
  }
};
