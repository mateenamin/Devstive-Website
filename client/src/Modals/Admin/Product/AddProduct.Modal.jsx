import { useState, useCallback, useMemo, useEffect } from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"
import { Get_Category_Api } from "../../../Api/User/Category/Category.Api"
import "react-toastify/dist/ReactToastify.css"
import { ImageIcon, Trash2Icon, Plus, Calendar } from "lucide-react"
import { createProduct } from "../../../Api/Admin/Product/Product.Api"

const MAX_IMAGES = 4
const MAX_IMAGE_SIZE_MB = 3 // 3MB limit
const allowedTypes = ["image/jpeg", "image/png", "image/jpg"]

const ProductModal = ({ isOpen, onClose, fetchApi }) => {
  const [categoryId, setCategoryId] = useState(null)

  const [categories, setCategories] = useState([])
  const [image, setImages] = useState([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [isAdding, setIsAdding] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const DS_Token = localStorage.getItem("DS_Token")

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

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm()

  const formValues = watch()
  const currentDescription = watch("description") || ""
  const isDescriptionValid = currentDescription.length <= 500

  useEffect(() => {
    getCategories()
  }, [])

  const handleImageChange = useCallback(
    (e) => {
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

      // Check max image limit
      if (image.length >= MAX_IMAGES) {
        toast.error("Maximum image limit reached")
        return
      }

      setImages((prev) => [
        ...prev,
        {
          url: URL.createObjectURL(file),
          file,
        },
      ])
    },
    [image.length],
  )

  const removeImage = useCallback((index) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }, [])

  const resetForm = useCallback(() => {
    reset()
    setImages([])
  }, [reset])

  const handleCategoryChange = (e) => {
    const selectedId = e.target.value
    if (!selectedId) {
      console.error("Selected category ID is null or undefined.")
      return
    }
    setCategoryId(selectedId)
  }

  const handleFormSubmit = useCallback(
    async (data) => {
      setIsAdding(true)
      const formData = new FormData()

      // Append form data
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value)
      })

      // Append image
      image.forEach((img) => formData.append("image", img.file))

      console.log("This product addition", formData)

      try {
        const responseData = await createProduct(formData, DS_Token)
        console.log(responseData)

        toast.success("Product added successfully!")
        fetchApi() // Refresh projects
        resetForm() // Reset the form
        onClose() // Close the modal
      } catch (error) {
        // Display backend error message
        toast.error(error.message)
      } finally {
        setIsAdding(false)
      }
    },
    [image, resetForm, onClose, fetchApi, DS_Token],
  )

  const isSubmitButtonDisabled = useMemo(() => {
    return (
      !formValues.category ||
      !formValues.name ||
      !formValues.description ||
      !formValues.client ||
      !formValues.technology ||
      !formValues.url ||
      !formValues.date ||
      image.length === 0
    )
  }, [
    formValues.category,
    formValues.name,
    formValues.description,
    formValues.client,
    formValues.technology,
    formValues.url,
    formValues.date,
    image.length,
  ])

  const handleCancel = () => {
    resetForm()
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-admintext/50 z-50">
      <div className="bg-admintext text-white p-6 rounded shadow-md max-w-4xl w-full flex flex-col md:flex-row">
        {/* Image Upload Section - Made Sticky */}
        <div className="w-full md:w-1/3 mb-4 md:mr-5">
          <div className="sticky top-0">
            <h3 className="minicontent font-bold mb-4 flex items-center gap-2">
              <ImageIcon className="w-5 h-5" />
              Product Images
            </h3>
            <div className="space-y-4">
              {/* Image Preview */}
              {image.map((image, index) => (
                <div key={index} className="relative">
                  <img
                    src={image.url || "/placeholder.svg"}
                    alt={`Product ${index + 1}`}
                    className="w-full h-24 object-cover rounded-lg border-2 border-bggray"
                  />
                  <button
                    onClick={() => removeImage(index)}
                    className="absolute top-1 right-1 bg-admintext bg-opacity-50 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-error transition-colors duration-200"
                  >
                    <Trash2Icon className="w-4 h-4 text-white" />
                  </button>
                </div>
              ))}

              {/* Upload Button */}
              {image.length < MAX_IMAGES && (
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
                    <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
                  </div>
                </label>
              )}
              {image.length === 0 && <p className="text-error microcontent mt-2">At least one image is required</p>}
            </div>
          </div>
        </div>

        {/* Form Section - Made Scrollable */}
        <div className="flex-grow mt-4 max-h-96 overflow-y-auto">
          <form onSubmit={handleSubmit(handleFormSubmit)}>
            {/* Category Select */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left microcontent">Category</label>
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
              {errors.category && <span className="text-red-500 microcontent">Required</span>}
            </div>

            {/* Product Name */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left microcontent">Product Name</label>
              <input
                placeholder="Name"
                {...register("name", { required: true })}
                className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
              />
              {errors.name && <span className="text-error microcontent">Required</span>}
            </div>

            {/* Client - New Field */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left microcontent">Client</label>
              <input
                placeholder="Client"
                {...register("client", { required: true })}
                className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
              />
              {errors.client && <span className="text-error microcontent">Required</span>}
            </div>

            {/* Technology - New Field */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left microcontent">Technology</label>
              <input
                placeholder="Technology"
                {...register("technology", { required: true })}
                className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
              />
              {errors.technology && <span className="text-error microcontent">Required</span>}
            </div>

            {/* URL - New Field */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left microcontent">URL</label>
              <input
                placeholder="URL"
                {...register("url", { required: true })}
                className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
              />
              {errors.url && <span className="text-error microcontent">Required</span>}
            </div>

            {/* Date - New Field */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left microcontent">Date</label>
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
              {errors.date && <span className="text-error microcontent">Required</span>}
            </div>

            {/* Description */}
            <div className="mb-4">
              <label className="block microcontent mb-2 text-left microcontent">Description</label>
              <textarea
                placeholder="Description"
                {...register("description", {
                  required: "Description is required",
                  minLength: 1,
                  maxLength: 500,
                })}
                className="w-full text-admintext p-2 bg-bggray rounded border border-bggray focus:border-primary focus:ring-1 focus:ring-primary transition-colors duration-200"
              />
              {errors.description && <span className="text-error microcontent">{errors.description.message}</span>}
              <div className="flex justify-between mt-1">
                <p className={`microcontent ${!isDescriptionValid ? "text-error" : "text-bggray"}`}>
                  {currentDescription.length}/500 characters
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
                disabled={isSubmitButtonDisabled || isAdding}
                className={`px-4 buttonadmin text-white rounded-md ${
                  isSubmitButtonDisabled
                    ? " cursor-not-allowed"
                    : "bg-primary hover:bg-primary/50 focus:ring-primary"
                }`}
              >
                {isAdding ? <img src="/Common/formloader.gif" alt="Loading..." className="h-6 w-6" /> : "Add Product"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
