import { useState, useCallback, useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { Get_Category_Api } from "../../../Api/User/Category/Category.Api";
import "react-toastify/dist/ReactToastify.css";
import { ImageIcon, Trash2Icon, Plus, Calendar } from "lucide-react";

import { Delete_Project_Image, Update_Project_Image, Update_Project} from "../../../urls";

const MAX_IMAGES = 4;
const MAX_IMAGE_SIZE = 3 * 1024 * 1024; // Ensure this is 3145728 bytes
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

const ProjectUpdateModal = ({ isOpen, onClose, fetchProjects, project }) => {
  const [categoryId, setCategoryId] = useState(null);
  const [categories, setCategories] = useState([]);
  const [images, setImages] = useState([]);
  const [originalImages, setOriginalImages] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  const DS_Token = localStorage.getItem("DS_Token");

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    watch,
    setValue,
    formState: { errors, dirtyFields },
  } = useForm();

  const formValues = watch();
  const currentDescription = watch("description") || "";
  const isDescriptionValid = currentDescription.length <= 1000;

  // Fetch categories when component mounts
  const getCategories = async () => {
    setLoading(true);
    try {
      const fetchedCategories = await Get_Category_Api();
      setCategories(fetchedCategories.data);
    } catch (error) {
      toast.error("Failed to fetch categories");
    }
    setLoading(false);
  };

  useEffect(() => {
    getCategories();
  }, []);

  // Initialize form with project data
  useEffect(() => {
    if (isOpen && project && categories.length > 0) {
      // Set form values
      setValue("category", project.category?._id || project.category);
      setValue("name", project.name);
      setValue("description", project.description);
      setValue("client", project.client);
      setValue("technology", project.technology);
      setValue("url", project.url);
      setValue("date", project.date ? project.date.split("T")[0] : ""); // Format date for input
      setExistingImages(project.image || []);

      // Set images
      const projectImages =
        project.image?.map((img) => ({
          url: img.url || img,
          isExisting: true,
          id: img._id || img,
        })) || [];

      setImages(projectImages);
      setOriginalImages([...projectImages]);

      setCategoryId(project.category?._id || project.category);

      // Reset dirty state
      setHasChanges(false);
    }
  }, [isOpen, project, setValue, categories]);

  // Check for changes in form values or images
  useEffect(() => {
    const formFieldsChanged = Object.keys(dirtyFields).length > 0;

    // Check if images have changed (added, removed, or order changed)
    let imagesChanged = false;
    if (images.length !== originalImages.length) {
      imagesChanged = true;
    } else {
      // Check if any non-existing images (newly added)
      imagesChanged = images.some((img) => !img.isExisting);

      // Check if any existing images were removed
      if (!imagesChanged) {
        const originalIds = originalImages.map((img) => img.id).filter(Boolean);
        const currentIds = images
          .filter((img) => img.isExisting)
          .map((img) => img.id)
          .filter(Boolean);
        imagesChanged = originalIds.some((id) => !currentIds.includes(id));
      }
    }

    setHasChanges(formFieldsChanged);
  }, [dirtyFields, images, originalImages]);

  const validateImage = (file) => {
    if (!file) return "Please select an image";
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      return "Invalid file type. Please upload JPEG, PNG, or WebP images";
    }
    if (file.size > MAX_IMAGE_SIZE) {
      return "Image size should be less than 3MB";
    }
    return null;
  };

  const handleImageChange = useCallback(
    async (e) => {
      const files = Array.from(e.target.files || []);
      const remainingSlots = MAX_IMAGES - existingImages.length;

      if (files.length > remainingSlots) {
        toast.error(`You can only upload ${remainingSlots} more image(s)`);
        return;
      }

      const currentFormValues = getValues();
      const currentImages = [...existingImages];

      for (const file of files) {
        const error = validateImage(file);
        if (error) {
          toast.error(error);
          continue;
        }

        const formData = new FormData();
        formData.append("image", file);
        const tempUrl = URL.createObjectURL(file);
        try {
          toast.info("Uploading image...", { autoClose: false });

          // Create a temporary URL for the file
       

          // Immediately update the UI with the temporary image
          // setExistingImages((prevImages) => [...prevImages, tempUrl]);

          const response = await fetch(
            `${Update_Project_Image}/${project._id}`,
            {
              method: "PATCH",
              body: formData,
              headers: {
                Authorization: `Bearer ${DS_Token}`,
              },
            }
          );

          if (!response.ok) throw new Error("Failed to upload image");

          const result = await response.json();
          // console.log("Ur result is", result.data.image);
          // setExistingImages((prevImages) => [...prevImages, tempUrl]);
          if (response) {
            // Immediately update the UI with the new image
            setExistingImages((prevImages) => [
              ...prevImages,
              ...result.data.image.filter((img) => !prevImages.includes(img)),
            ]);

            // setprojectData((prevData) => ({
            //   ...prevData,
            //   images: result.image,
            // }));
            console.log("Updated images:", result.image);
          }

          Object.entries(currentFormValues).forEach(([key, value]) => {
            setValue(key, value);
          });

          toast.dismiss();
          toast.success("Image uploaded successfully!");
        } catch (error) {
          // If there's an error, remove the temporary image
          setExistingImages((prevImages) =>
            prevImages.filter((img) => img !== tempUrl)
          );
          toast.dismiss();
          toast.error(error.message || "Failed to upload image");
        }
      }
    },
    [existingImages, project._id, getValues, setValue, DS_Token]
  );

  const removeImage = async (imagePath) => {
    console.log("Length is", existingImages.length);
    if (existingImages.length === 1) {
      toast.error("At least one image is required");
      return;
    }
    console.log("Image is", imagePath);
    try {
      toast.info("Deleting image...", { autoClose: false });
      const response = await fetch(`${Delete_Project_Image}/${project._id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${DS_Token}`,
        },
        body: JSON.stringify({ imagePath: imagePath.trim() }),
      });

      if (!response.ok) throw new Error("Failed to delete image");
      setExistingImages((prevImages) =>
        prevImages.filter((img) => img !== imagePath)
      );
      toast.dismiss();
      toast.success("Image removed successfully!");
      // fetchprojectData();
    } catch (error) {
      toast.dismiss();
      toast.error(error.message || "Failed to remove image");
    }
  };

  const handleCategoryChange = (e) => {
    const selectedId = e.target.value;
    if (!selectedId) {
      console.error("Selected category ID is null or undefined.");
      return;
    }
    setCategoryId(selectedId);
  };

  const handleFormSubmit = useCallback(
    async (data) => {
      setIsUpdating(true);
      const formData = new FormData();
  
      // Append form data
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value);
      });
  
      // Append project ID
      formData.append("projectId", project._id);
  
      try {
        const response = await fetch(
          `${Update_Project}/${project._id}`, // Replace with actual endpoint
          {
            method: "PATCH",
            headers: {
              Authorization: `Bearer ${DS_Token}`,
              // Do not manually set Content-Type when using FormData; the browser handles it
            },
            body: formData,
          }
        );
  
        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || "Failed to update project");
        }
  
        const responseData = await response.json();
        console.log(responseData);
  
        toast.success("Project updated successfully!");
        fetchProjects();
        onClose();
      } catch (error) {
        toast.error(error.message || "Failed to update project");
      } finally {
        setIsUpdating(false);
      }
    },
    [onClose, fetchProjects, DS_Token, project]
  );
  
  

  const isSubmitButtonDisabled = useMemo(() => {
    return (
      isUpdating ||  // Only disable if currently updating
      !formValues.category ||
      !formValues.name ||
      !formValues.description ||
      !formValues.client ||
      !formValues.technology ||
      !formValues.url ||
      !formValues.date
    );
  }, [
    isUpdating,
    formValues.category,
    formValues.name,
    formValues.description,
    formValues.client,
    formValues.technology,
    formValues.url,
    formValues.date,
  ]);

  const handleCancel = () => {
    reset();
    onClose();
  };

  if (!isOpen) return null;

  console.log("Images are exisiting image",existingImages);
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-admintext/50 z-50">
      <div className="bg-admintext text-white p-6 rounded shadow-md max-w-4xl w-full flex flex-col md:flex-row">
        {/* Image Upload Section - Made Sticky */}
        <div className="w-full md:w-1/3 mb-4 md:mr-5">
          <div className="sticky top-0">
            <h3 className="minicontent font-bold mb-4 flex items-center gap-2">
              <ImageIcon className="w-5 h-5" />
              Project Images
            </h3>
            <div className="space-y-4">
              {/* Image Preview */}
              {existingImages.map((image, index) => (
                <div key={index} className="relative">
                  <img
                    src={image}
                    alt={`Project ${index + 1}`}
                    className="w-full h-24 object-cover rounded-lg border-2 border-bggray"
                  />
                  <button
                    onClick={() => removeImage(image)}
                    className="absolute top-1 right-1 bg-admintext bg-opacity-50 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-error transition-colors duration-200"
                  >
                    <Trash2Icon className="w-4 h-4 text-white" />
                  </button>
                </div>
              ))}

              {/* Upload Button */}
              {images.length < MAX_IMAGES && (
                <label className="cursor-pointer block">
                  <div className="w-full h-24 border-2 border-dashed border-white rounded-lg flex flex-col items-center justify-center gap-2 hover:border-admintext transition-colors duration-200">
                    <div className="flex justify-center items-center">
                      <span className="text-sm text-priamry flex-col justify-center items-center">
                        <Plus />{" "}
                      </span>
                      <div className="flex flex-col items-start justify-start ">
                        <span className="text-sm text-white">
                          {`Format: JPG, JPEG , PNG 
                          `}
                        </span>
                        <span className="text-sm text-white">
                          {` 
                          Size:     3 MB 
                          `}
                        </span>
                        <span className="text-sm text-white">
                          {`
                          Dimension:1000 x 1500 px.`}
                        </span>
                      </div>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </div>
                </label>
              )}
              {images.length === 0 && (
                <p className="text-error microcontent mt-2">
                  At least one image is required
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Form Section - Made Scrollable */}
        <div className="flex-grow mt-4 max-h-96 overflow-y-auto">
          <form onSubmit={handleSubmit(handleFormSubmit)}>
            {/* Category Select */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left microcontent">
                Category
              </label>
              <select
                {...register("category", { required: true })}
                onChange={handleCategoryChange}
                className="w-full text-admintext p-2 bg-white rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
              {errors.category && (
                <span className="text-red-500 microcontent">Required</span>
              )}
            </div>

            {/* Project Name */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left microcontent">
                Project Name
              </label>
              <input
                placeholder="Name"
                {...register("name", { required: true })}
                className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
              />
              {errors.name && (
                <span className="text-error microcontent">Required</span>
              )}
            </div>

            {/* Client - New Field */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left microcontent">
                Client
              </label>
              <input
                placeholder="Client"
                {...register("client", { required: true })}
                className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
              />
              {errors.client && (
                <span className="text-error microcontent">Required</span>
              )}
            </div>

            {/* Technology - New Field */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left microcontent">
                Technology
              </label>
              <input
                placeholder="Technology"
                {...register("technology", { required: true })}
                className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
              />
              {errors.technology && (
                <span className="text-error microcontent">Required</span>
              )}
            </div>

            {/* URL - New Field */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left microcontent">
                URL
              </label>
              <input
                placeholder="URL"
                {...register("url", { required: true })}
                className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
              />
              {errors.url && (
                <span className="text-error microcontent">Required</span>
              )}
            </div>

            {/* Date - New Field */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left microcontent">
                Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  placeholder="Select Date"
                  {...register("date", { required: true })}
                  className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
                />
                <Calendar
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                  size={16}
                />
              </div>
              {errors.date && (
                <span className="text-error microcontent">Required</span>
              )}
            </div>

            {/* Description */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left microcontent">
                Description
              </label>
              <textarea
                placeholder="Description"
                {...register("description", {
                  required: "Description is required",
                  minLength: 1,
                  maxLength: 1000,
                })}
                className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
              />
              {errors.description && (
                <span className="text-error microcontent">
                  {errors.description.message}
                </span>
              )}
              <div className="flex justify-between mt-1">
                <p
                  className={`microcontent ${
                    !isDescriptionValid ? "text-error" : "text-bggray"
                  }`}
                >
                  {currentDescription.length}/1000 characters
                </p>
              </div>
            </div>

            {/* Buttons Container */}
            <div className="flex justify-end gap-4 mt-6">
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 buttonadmin bg-bggray text-admintext rounded hover:bg-mehroon hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitButtonDisabled || isUpdating}
                className={`px-4 buttonadmin text-white rounded-md ${
                  isSubmitButtonDisabled
                    ? "cursor-not-allowed"
                    : "bg-primary hover:bg-primary/50 focus:ring-primary"
                }`}
              >
                {isUpdating ? (
                  <img
                    src="/Common/formloader.gif"
                    alt="Loading..."
                    className="h-6 w-6"
                  />
                ) : (
                  "Update Project"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProjectUpdateModal;
