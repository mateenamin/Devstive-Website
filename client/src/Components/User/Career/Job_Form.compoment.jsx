import { useState } from "react";
import { CloudUpload } from "lucide-react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

// Api

import { Submit_Career_Form } from "../../../Api/User/Career/Career.Api";

const Job_Form = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    yourEmail: "",
    phoneNumber: "",
    city: "",
    address: "",
    state: "",
    postalCode: "",
    resume: null,
    jobId: id,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, resume: e.target.files[0] });
  };

  const removeFile = () => {
    setFormData({ ...formData, resume: null });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formDataToSend = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      formDataToSend.append(key, value);
    });

    try {
      const result = await Submit_Career_Form(formDataToSend);

      if (result.success) {
        toast.success("Form submitted successfully");
        setFormData({
          firstName: "",
          lastName: "",
          yourEmail: "",
          phoneNumber: "",
          city: "",
          address: "",
          state: "",
          postalCode: "",
          resume: null,
        });
      } else {
        toast.error(result.error);
      }
    } catch (error) {
      toast.error(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="max-w-5xl mx-auto mt-14 bg-white isolate_container flex flex-col gap-y-8">
        <div className="flex flex-col gap-y-2 lg:gap-y-6">
          <h2 className="heading font-semibold">
            <span className="text-primary">Lahore</span> Job Openings
          </h2>
          <div>
            <p className="content">Senior UI UX Designer</p>
            <p className="text-sm">Lahore, Punjab, Pakistan - Full Time</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="firstName"
              placeholder="First Name"
              value={formData.firstName}
              onChange={handleChange}
              className="py-3 px-6 border rounded w-full bg-[#f6f6f6] text-gray-400 placeholder-gray-400 focus:outline-none focus:ring-0"
              autoComplete="off"
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={handleChange}
              className="py-3 px-6 border rounded w-full bg-[#f6f6f6] text-gray-400 placeholder-gray-400 focus:outline-none focus:ring-0"
              autoComplete="off"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input
              type="yourEmail"
              name="yourEmail"
              placeholder="Email"
              value={formData.yourEmail}
              onChange={handleChange}
              className="py-3 px-6 border rounded w-full bg-[#f6f6f6] text-gray-400 placeholder-gray-400 focus:outline-none focus:ring-0"
              autoComplete="off"
            />
            <input
              type="text"
              name="phoneNumber"
              placeholder="Phone Number"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="py-3 px-6 border rounded w-full bg-[#f6f6f6] text-gray-400 placeholder-gray-400 focus:outline-none focus:ring-0"
              autoComplete="off"
            />
          </div>

          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
            className="py-3 px-6 border rounded w-full bg-[#f6f6f6] text-gray-400 placeholder-gray-400 focus:outline-none focus:ring-0"
            autoComplete="off"
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="py-3 px-6 border rounded w-full bg-[#f6f6f6] text-gray-400 placeholder-gray-400 focus:outline-none focus:ring-0"
            autoComplete="off"
          />
          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="state"
              placeholder="State"
              value={formData.state}
              onChange={handleChange}
              className="py-3 px-6 border rounded w-full bg-[#f6f6f6] text-gray-400 placeholder-gray-400 focus:outline-none focus:ring-0"
              autoComplete="off"
            />
            <input
              type="text"
              name="postalCode"
              placeholder="Postal Code"
              value={formData.postalCode}
              onChange={handleChange}
              className="py-3 px-6 border rounded w-full bg-[#f6f6f6] text-gray-400 placeholder-gray-400 focus:outline-none focus:ring-0"
              autoComplete="off"
            />
          </div>
          <div className="relative w-full">
            <input
              type="file"
              name="resume"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="flex items-center justify-between px-6 py-6 border rounded w-full bg-[#f6f6f6] text-gray-400">
              <span>
                {formData.resume ? formData.resume.name : "Upload Resume"}
              </span>
              {formData.resume ? (
                <button
                  type="button"
                  onClick={removeFile}
                  className="text-red-500"
                >
                  ✖
                </button>
              ) : (
                <CloudUpload className="w-5 h-5 text-gray-400" />
              )}
            </div>
          </div>
          <div className="flex justify-center">
            <button
              className="w-1/2 sm:w-1/3 lg:w-[20%] rounded-4xl mx-auto bg-primary text-white py-3 flex justify-center items-center"
              disabled={loading}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                "Submit"
              )}
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Job_Form;
