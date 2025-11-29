import { useState, useCallback, useEffect } from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"
import { Get_Category_Api } from "../../../Api/User/Category/Category.Api"
import "react-toastify/dist/ReactToastify.css"
import { ImageIcon, Trash2Icon, Plus, X, Info } from "lucide-react"
import { updateService } from "../../../Api/Admin/Service/Service.Api"

const MAX_IMAGE_SIZE_MB = 3 // 3MB limit
const allowedTypes = ["image/jpeg", "image/png", "image/jpg"]

const UpdateServiceModal = ({ isOpen, onClose, service, fetchApi }) => {
  const [categoryId, setCategoryId] = useState(null)
  const [categories, setCategories] = useState([])
  const [icon, setIcon] = useState(null)
  const [features, setFeatures] = useState([{ name: "", description: "" }])
  const [showFeaturesExample, setShowFeaturesExample] = useState(false)
  const [loading, setLoading] = useState(false)
  const [isUpdating, setIsUpdating] = useState(false)
  const [error, setError] = useState("")
  const [hasChanges, setHasChanges] = useState(false)
  const [originalValues, setOriginalValues] = useState({})

  const DS_Token = localStorage.getItem("DS_Token")

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    getValues,
    formState: { errors, isDirty },
  } = useForm({
    mode: "onChange",
  })

  const formValues = watch()
  const currentDescription = watch("description") || ""
  const isDescriptionValid = currentDescription.length <= 500
  const currentApproach = watch("approach") || ""
  const isApproachValid = currentApproach.length <= 500
  const currentBenefits = watch("benefits") || ""
  const isBenefitsValid = currentBenefits.length <= 500

  // Initialize form with service data
  useEffect(() => {
    if (service) {
      // Store original values for comparison
      const origValues = {
        name: service.name || "",
        description: service.description || "",
        approach: service.approach || "",
        color: service.color || "#000000",
        workUrl: service.workUrl || "",
        benefits: service.benefits || "",
        category:
          service.category ||
          (typeof service.categoryId === "object" && service.categoryId?._id
            ? service.categoryId._id
            : service.categoryId),
        features: service.features || service.feature || [],
      }
      setOriginalValues(origValues)

      // Set basic form fields
      setValue("name", origValues.name, { shouldDirty: false })
      setValue("description", origValues.description, { shouldDirty: false })
      setValue("approach", origValues.approach, { shouldDirty: false })
      setValue("color", origValues.color, { shouldDirty: false })
      setValue("workUrl", origValues.workUrl, { shouldDirty: false })
      setValue("benefits", origValues.benefits, { shouldDirty: false })

      // Set category
      if (service.category) {
        setCategoryId(service.category)
        setValue("category", service.category, { shouldDirty: false })
      } else if (service.categoryId) {
        // Handle nested categoryId object
        const categoryIdValue =
          typeof service.categoryId === "object" && service.categoryId?._id
            ? service.categoryId._id
            : service.categoryId

        setCategoryId(categoryIdValue)
        setValue("category", categoryIdValue, { shouldDirty: false })
      }

      // Set icon
      if (service.icon) {
        setIcon({
          url: service.icon,
          originalPath: service.icon,
          isExisting: true,
        })
      }

      // Set features - check for both "features" and "feature" fields
      if (service.features && Array.isArray(service.features) && service.features.length > 0) {
        setFeatures(service.features)
      } else if (service.feature && Array.isArray(service.feature) && service.feature.length > 0) {
        // Handle "feature" field (singular) if "features" is not available
        setFeatures(service.feature)
      } else if (service.features && typeof service.features === "string") {
        try {
          const parsedFeatures = JSON.parse(service.features)
          if (Array.isArray(parsedFeatures)) {
            setFeatures(parsedFeatures)
          }
        } catch (e) {
          console.error("Error parsing features:", e)
          setFeatures([{ name: "", description: "" }])
        }
      } else {
        // Default empty feature
        setFeatures([{ name: "", description: "" }])
      }
    }
  }, [service, setValue])

  // Check for changes
  useEffect(() => {
    if (!service || !originalValues) return

    const currentValues = getValues()

    // Debug logs to help identify the issue
    console.log("Current values:", currentValues)
    console.log("Original values:", originalValues)

    // Check for form field changes
    const hasFormChanges =
      currentValues.name !== originalValues.name ||
      currentValues.description !== originalValues.description ||
      currentValues.approach !== originalValues.approach ||
      currentValues.color !== originalValues.color ||
      currentValues.workUrl !== originalValues.workUrl ||
      currentValues.benefits !== originalValues.benefits ||
      currentValues.category !== originalValues.category

    console.log("Has form changes:", hasFormChanges)

    // Check for icon changes
    const hasIconChanges = icon && (!icon.isExisting || icon.file)
    console.log("Has icon changes:", hasIconChanges)

    // Compare features
    let hasFeatureChanges = false
    const originalFeatures = originalValues.features || []

    if (Array.isArray(originalFeatures)) {
      if (features.length !== originalFeatures.length) {
        hasFeatureChanges = true
      } else {
        for (let i = 0; i < features.length; i++) {
          if (
            features[i].name !== (originalFeatures[i]?.name || "") ||
            features[i].description !== (originalFeatures[i]?.description || "")
          ) {
            hasFeatureChanges = true
            break
          }
        }
      }
    }

    console.log("Has feature changes:", hasFeatureChanges)

    // Set the overall change status
    const anyChanges = hasFormChanges || hasIconChanges || hasFeatureChanges || isDirty
    console.log("Any changes detected:", anyChanges)
    setHasChanges(anyChanges)
  }, [service, getValues, icon, features, originalValues, isDirty])

  // Add a watch effect to detect changes in form fields
  useEffect(() => {
    const subscription = watch((value, { name, type }) => {
      console.log(`Field ${name} changed to ${value[name]}, original: ${originalValues[name]}`)
      if (originalValues[name] !== undefined && value[name] !== originalValues[name]) {
        console.log("Change detected in field:", name)
        setHasChanges(true)
      }
    })

    return () => subscription.unsubscribe()
  }, [watch, originalValues])

  const getCategories = async () => {
    setLoading(true)
    try {
      const fetchedCategories = await Get_Category_Api()
      setCategories(fetchedCategories.data)
    } catch (error) {
      toast.error("Failed to fetch categories")
    }
    setLoading(false)
  }

  useEffect(() => {
    getCategories()
  }, [])

  const handleIconChange = useCallback((e) => {
    const file = e.target.files?.[0]

    if (!file) return

    // Check file size (convert bytes to MB)
    if (file.size > MAX_IMAGE_SIZE_MB * 1024 * 1024) {
      toast.error("Image size cannot be more than 3MB")
      return
    }
    if (!allowedTypes.includes(file.type)) {
      toast.error("Only PNG, JPG, and JPEG formats are allowed")
      return
    }

    setIcon({
      url: URL.createObjectURL(file),
      file,
      isExisting: false,
    })

    // Explicitly set hasChanges when icon changes
    setHasChanges(true)
  }, [])

  const removeIcon = useCallback(() => {
    setIcon(null)
    // Explicitly set hasChanges when icon is removed
    setHasChanges(true)
  }, [])

  const addFeature = useCallback(() => {
    setFeatures([...features, { name: "", description: "" }])
    // Explicitly set hasChanges when feature is added
    setHasChanges(true)
  }, [features])

  const removeFeature = useCallback(
    (index) => {
      if (features.length > 1) {
        const newFeatures = [...features]
        newFeatures.splice(index, 1)
        setFeatures(newFeatures)
        // Explicitly set hasChanges when feature is removed
        setHasChanges(true)
      } else {
        toast.error("At least one feature is required")
      }
    },
    [features],
  )

  const handleFeatureChange = useCallback(
    (index, field, value) => {
      const newFeatures = [...features]
      newFeatures[index][field] = value
      setFeatures(newFeatures)
      // Explicitly set hasChanges when feature is changed
      setHasChanges(true)
    },
    [features],
  )

  const resetForm = useCallback(() => {
    if (service) {
      // Reset to original service data
      setValue("name", originalValues.name || "", { shouldDirty: false })
      setValue("description", originalValues.description || "", { shouldDirty: false })
      setValue("approach", originalValues.approach || "", { shouldDirty: false })
      setValue("color", originalValues.color || "#000000", { shouldDirty: false })
      setValue("workUrl", originalValues.workUrl || "", { shouldDirty: false })
      setValue("benefits", originalValues.benefits || "", { shouldDirty: false })

      if (service.category) {
        setCategoryId(service.category)
        setValue("category", service.category, { shouldDirty: false })
      } else if (service.categoryId) {
        // Handle nested categoryId object
        const categoryIdValue =
          typeof service.categoryId === "object" && service.categoryId?._id
            ? service.categoryId._id
            : service.categoryId

        setCategoryId(categoryIdValue)
        setValue("category", categoryIdValue, { shouldDirty: false })
      }

      if (service.icon) {
        setIcon({
          url: service.icon,
          originalPath: service.icon,
          isExisting: true,
        })
      } else {
        setIcon(null)
      }

      // Reset features - check for both "features" and "feature" fields
      if (service.features && Array.isArray(service.features) && service.features.length > 0) {
        setFeatures(service.features)
      } else if (service.feature && Array.isArray(service.feature) && service.feature.length > 0) {
        setFeatures(service.feature)
      } else if (service.features && typeof service.features === "string") {
        try {
          const parsedFeatures = JSON.parse(service.features)
          if (Array.isArray(parsedFeatures)) {
            setFeatures(parsedFeatures)
          }
        } catch (e) {
          console.error("Error parsing features:", e)
          setFeatures([{ name: "", description: "" }])
        }
      } else {
        setFeatures([{ name: "", description: "" }])
      }

      // Reset the change status
      setHasChanges(false)
    } else {
      reset()
      setIcon(null)
      setFeatures([{ name: "", description: "" }])
    }
  }, [service, setValue, reset, originalValues])

  const handleCategoryChange = (e) => {
    const selectedId = e.target.value
    if (!selectedId) {
      console.error("Selected category ID is null or undefined.")
      return
    }
    setCategoryId(selectedId)
    // Explicitly set hasChanges when category changes
    if (selectedId !== originalValues.category) {
      setHasChanges(true)
    }
  }

  const handleFormSubmit = useCallback(
    async (data) => {
      if (!service || !service._id) {
        toast.error("Service ID is missing")
        return
      }
  
      // Validate features
      const isValidFeatures = features.every((feature) => feature.name && feature.description)
      if (!isValidFeatures) {
        toast.error("All feature fields are required")
        return
      }
  
      setIsUpdating(true)
      const formData = new FormData()
  
      // Append form data with category renamed to categoryId
      Object.entries(data).forEach(([key, value]) => {
        if (key === "category") {
          formData.append("categoryId", value)
        } else {
          formData.append(key, value)
        }
      })
  
      // Append icon only if it's a new file
      if (icon?.file) {
        formData.append("icon", icon.file)
      }
  
      // Append features as JSON - use "feature" field name if that's what the API expects
      if (service.feature) {
        formData.append("feature", JSON.stringify(features))
      } else {
        formData.append("features", JSON.stringify(features))
      }
  
      try {
        const responseData = await updateService(service._id, formData, DS_Token)
        console.log(responseData)
  
        toast.success("Service updated successfully!")
        fetchApi() // Refresh services
        onClose() // Close the modal
      } catch (error) {
        // Display backend error message
        toast.error(error.message || "Failed to update service")
        setError(error.message || "Failed to update service")
      } finally {
        setIsUpdating(false)
      }
    },
    [service, icon, features, onClose, fetchApi, DS_Token],
  )

  const isSubmitButtonDisabled = () => {
    const isValidFeatures = features.every((feature) => feature.name && feature.description)
    
    // Use isDirty from react-hook-form to check form changes
    // Add simple checks for icon changes and feature changes
    const hasIconChanges = icon?.file !== undefined
    const hasAnyChanges = isDirty || hasIconChanges || features.some(f => f.name !== "" || f.description !== "")
    
    return (
      !formValues.category ||
      !formValues.name ||
      !formValues.description ||
      !formValues.approach ||
      !formValues.color ||
      !formValues.workUrl ||
      !formValues.benefits ||
      !icon ||
      !isValidFeatures ||
      !hasAnyChanges
    )
  }

  const handleCancel = () => {
    resetForm()
    onClose()
  }

  const FeaturesExampleModal = () => (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
      <div className="bg-admintext p-6 rounded-lg shadow-lg max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-white">Features Example</h3>
          <button onClick={() => setShowFeaturesExample(false)} className="text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>
        <div className="bg-gray-800 p-4 rounded-lg">
          <pre className="text-white text-sm overflow-auto">
            {JSON.stringify(
              [
                {
                  name: "Custom Website Design & Development",
                  description: "Tailored websites that match your brand and business needs.",
                },
                {
                  name: "Responsive Design",
                  description:
                    "Optimized for all devices, ensuring a great experience on desktops, tablets, and smartphones.",
                },
              ],
              null,
              2,
            )}
          </pre>
        </div>
        <div className="mt-4 text-white text-sm">
          <p>Each feature should have:</p>
          <ul className="list-disc pl-5 mt-2">
            <li>A name (short title)</li>
            <li>A description (brief explanation)</li>
          </ul>
        </div>
        <button
          onClick={() => setShowFeaturesExample(false)}
          className="mt-4 px-4 buttonadmin bg-bggray text-admintext rounded hover:bg-mehroon hover:text-white transition-colors w-full"
        >
          Close
        </button>
      </div>
    </div>
  )

  if (!isOpen || !service) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-admintext/50 z-50">
      <div className="bg-admintext text-white p-6 rounded shadow-md max-w-4xl w-full flex flex-col md:flex-row">
        {/* Icon Upload Section */}
        <div className="w-full md:w-1/3 mb-4 md:mr-5">
          <div className="sticky top-0">
            <h3 className="minicontent font-bold mb-4 flex items-center gap-2">
              <ImageIcon className="w-5 h-5" />
              Service Icon
            </h3>
            <div className="space-y-4">
              {/* Icon Preview */}
              {icon ? (
                <div className="relative">
                  <img
                    src={icon.url || "/placeholder.svg"}
                    alt="Service Icon"
                    className="w-full h-24 object-cover rounded-lg border-2 border-bggray"
                  />
                  <button
                    onClick={removeIcon}
                    className="absolute top-1 right-1 bg-admintext bg-opacity-50 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-error transition-colors duration-200"
                  >
                    <Trash2Icon className="w-4 h-4 text-white" />
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer block">
                  <div className="w-full h-24 border-2 border-dashed border-white rounded-lg flex flex-col items-center justify-center gap-2 hover:border-admintext transition-colors duration-200">
                    <div className="flex justify-center items-center">
                      <span className="text-sm text-priamry flex-col justify-center items-center">
                        <Plus />{" "}
                      </span>
                      <div className="flex flex-col items-start justify-start ">
                        <span className="text-sm text-white">
                          {`Format: JPG, JPEG, PNG 
                          `}
                        </span>
                        <span className="text-sm text-white">
                          {` 
                          Size:     3 MB 
                          `}
                        </span>
                        <span className="text-sm text-white">
                          {`
                          Dimension: Square recommended`}
                        </span>
                      </div>
                    </div>
                    <input type="file" accept="image/*" onChange={handleIconChange} className="hidden" />
                  </div>
                </label>
              )}
              {!icon && <p className="text-error microcontent mt-2">Icon is required</p>}
            </div>
          </div>
        </div>

        {/* Form Section - Made Scrollable */}
        <div className="flex-grow mt-4 max-h-[70vh] overflow-y-auto">
          <form onSubmit={handleSubmit(handleFormSubmit)}>
            {/* Category Select */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left">Category</label>
              <select
                {...register("category", { required: true })}
                onChange={handleCategoryChange}
                className="w-full text-admintext p-2 bg-white rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
              >
                <option value="">Select a category</option>
                {categories.map((category) => (
                  <option key={category._id} value={category._id} selected={category._id === categoryId}>
                    {category.name}
                  </option>
                ))}
              </select>
              {errors.category && <span className="text-red-500 microcontent">Required</span>}
            </div>

            {/* Service Name */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left">Service Name</label>
              <input
                placeholder="Name"
                {...register("name", { required: true })}
                className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
              />
              {errors.name && <span className="text-error microcontent">Required</span>}
            </div>

            {/* Description */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left">Description</label>
              <textarea
                placeholder="Description"
                {...register("description", {
                  required: "Description is required",
                  minLength: 1,
                  maxLength: 500,
                })}
                className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
                rows={3}
              />
              {errors.description && <span className="text-error microcontent">{errors.description.message}</span>}
              <div className="flex justify-between mt-1">
                <p className={`microcontent ${!isDescriptionValid ? "text-error" : "text-bggray"}`}>
                  {currentDescription.length}/500 characters
                </p>
              </div>
            </div>

            {/* Approach */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left">Approach</label>
              <textarea
                placeholder="Approach"
                {...register("approach", {
                  required: "Approach is required",
                  minLength: 1,
                  maxLength: 500,
                })}
                className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
                rows={3}
              />
              {errors.approach && <span className="text-error microcontent">{errors.approach.message}</span>}
              <div className="flex justify-between mt-1">
                <p className={`microcontent ${!isApproachValid ? "text-error" : "text-bggray"}`}>
                  {currentApproach.length}/500 characters
                </p>
              </div>
            </div>

            {/* Color */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left">Color (Hex code)</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={watch("color") || "#000000"}
                  onChange={(e) => {
                    setValue("color", e.target.value)
                    if (e.target.value !== originalValues.color) {
                      setHasChanges(true)
                    }
                  }}
                  className="h-10 w-10 rounded cursor-pointer"
                />
                <input
                  placeholder="#FFFFFF"
                  {...register("color", { required: true })}
                  className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
                />
              </div>
              {errors.color && <span className="text-error microcontent">Required</span>}
            </div>

            {/* Work URL */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left">Work URL</label>
              <input
                placeholder="https://example.com"
                {...register("workUrl", { required: true })}
                className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
              />
              {errors.workUrl && <span className="text-error microcontent">Required</span>}
            </div>

            {/* Benefits */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left">Benefits</label>
              <textarea
                placeholder="Benefits"
                {...register("benefits", {
                  required: "Benefits are required",
                  minLength: 1,
                  maxLength: 500,
                })}
                className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
                rows={3}
              />
              {errors.benefits && <span className="text-error microcontent">{errors.benefits.message}</span>}
              <div className="flex justify-between mt-1">
                <p className={`microcontent ${!isBenefitsValid ? "text-error" : "text-bggray"}`}>
                  {currentBenefits.length}/500 characters
                </p>
              </div>
            </div>

            {/* Features */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <label className="block microcontent text-left">Features</label>
                <button
                  type="button"
                  onClick={() => setShowFeaturesExample(true)}
                  className="flex items-center text-xs text-blue-400 hover:text-blue-300"
                >
                  <Info className="w-3 h-3 mr-1" /> View Example
                </button>
              </div>

              {features.map((feature, index) => (
                <div key={index} className="mb-3 p-3 bg-gray-800 rounded-lg">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="text-sm font-medium">Feature {index + 1}</h4>
                    <button
                      type="button"
                      onClick={() => removeFeature(index)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2Icon className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="mb-2">
                    <input
                      placeholder="Feature Name"
                      value={feature.name}
                      onChange={(e) => handleFeatureChange(index, "name", e.target.value)}
                      className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
                    />
                  </div>

                  <div>
                    <textarea
                      placeholder="Feature Description"
                      value={feature.description}
                      onChange={(e) => handleFeatureChange(index, "description", e.target.value)}
                      className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
                      rows={2}
                    />
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addFeature}
                className="w-full p-2 mt-2 bg-gray-700 hover:bg-gray-600 rounded-lg flex items-center justify-center"
              >
                <Plus className="w-4 h-4 mr-1" /> Add Feature
              </button>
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
                disabled={isSubmitButtonDisabled() || isUpdating}
                className={`px-4 buttonadmin text-white rounded-md ${
                  isSubmitButtonDisabled() || isUpdating
                    ? "bg-gray-500 cursor-not-allowed"
                    : "bg-primary hover:bg-primary/80 focus:ring-primary"
                }`}
              >
                {isUpdating ? (
                  <img src="/Common/formloader.gif" alt="Loading..." className="h-6 w-6" />
                ) : (
                  "Update Service"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {showFeaturesExample && <FeaturesExampleModal />}
    </div>
  )
}

export default UpdateServiceModal
