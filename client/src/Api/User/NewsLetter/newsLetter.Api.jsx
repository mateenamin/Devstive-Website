import { Add_Subscriber } from "../../../urls";

const Add_Subscriber_Api = async (subscriberEmail) => {
  try {
    let request = await fetch(Add_Subscriber, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({subscriberEmail}),
    });

    let response = await request.json(); 

    if (!request.ok || !response.success) {
      throw new Error(response.message || "Something went wrong");
    }
   
    return response;

  } catch (error) {
    console.error(error.message);
    return { success: false, message: error.message };
  }
};

export default Add_Subscriber_Api;
