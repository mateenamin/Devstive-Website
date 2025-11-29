import React, { forwardRef, useState } from "react";
import Button from "../Common/Button.component";
import toast, { Toaster } from "react-hot-toast";

// API
import { Contact_Form_Add } from "../../../Api/User/Contact.api";

const Contact_Form = forwardRef((props, ref) => {
  const [formData, setFormData] = useState({
    fullname: "",
    phone: "",
    email: "",
    address: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    
    e.preventDefault();

    if(formData.fullname.length < 3) {
      toast.error("Name field cannot be shorter then 3 characters")
      return;
    }

    if(formData.message.length < 10) {
      toast.error("Please write proper query message")
      return;
    }

    const phoneRegex = /^(03\d{9}|\+923\d{9})$/;

    if (!phoneRegex.test(formData.phone)) {
      toast.error("Please enter a valid Pakistani phone number.");
      return;
    }


    // here handle the phone regex

    try {
      setLoading(true)
      const response = await Contact_Form_Add(formData);

      if (response.success) {
        toast.success("Form submitted successfully!");
        setFormData({
          fullname: "",
          phone: "",
          email: "",
          address: "",
          message: "",
        });
      } else {
        toast.error("Failed to submit the form.");
      }
    } catch (err) {
      toast.error("An error occurred while submitting the form.");
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section ref={ref}>
      <Toaster position="top-center" reverseOrder={false} />
      <div className="space-y-4 paddingtop paddingbottom">
        <h3 className="subheading text-center text-bluedark font-medium">
          <span className="font-semibold">Let's</span>{" "}
          <span className="font-thin">talk</span>
        </h3>
        <form className="spaceItems isolate_bars mx-auto" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full border border-gray-300 rounded-md inputfield inputtext"
              required
            />
            <input
              type="number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone"
              className="w-full border border-gray-300 rounded-md inputfield inputtext"
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full border border-gray-300 rounded-md inputfield inputtext"
              required
            />
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Address"
              className="w-full border border-gray-300 rounded-md inputfield inputtext"
              required
            />
          </div>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="What's your query?"
            className="w-full border border-gray-300 rounded-md inputfield inputtext h-32"
            required
          ></textarea>
          <Button text={loading ? "Submitting..." : "Submit"} disabled={loading} />
        </form>
      </div>
    </section>
  );
});

export default Contact_Form;
