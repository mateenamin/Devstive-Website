import { useState, useEffect } from "react";
import { fetchCategoriesById } from "../../../Api/Admin/Category/Categories.Api";

const ViewModal = ({ isOpen, data, onClose }) => {
  const [enlargedImage, setEnlargedImage] = useState(null);
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen || !data) return null;

  const handleImageClick = (src) => {
    setEnlargedImage(src); // Set the clicked image as enlarged
  };

  const closeEnlargedImage = () => {
    setEnlargedImage(null); // Close the enlarged image
  };

  // Format date function
  const formatDate = (dateString) => {
    if (!dateString) return "";

    const date = new Date(dateString);
    // Check if date is valid
    if (isNaN(date.getTime())) return dateString;

    return date.toLocaleString(); // Format date using built-in JS function
  };

  const formatDateOnly = (dateString) => {
    if (!dateString) return "";

    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;

    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
      2,
      "0"
    )}-${String(date.getDate()).padStart(2, "0")}`;
  };

  // Function to render images - handles both single image and array of images
  const renderImages = () => {
    // Check if there's an images array
    if (data.images && Array.isArray(data.images) && data.images.length > 0) {
      return (
        <div className="mb-4 text-start">
          <strong className="capitalize">Images:</strong>
          <div className="flex gap-2 mt-2 flex-wrap">
            {data.images.map((imgSrc, index) => (
              <img
                key={index}
                src={imgSrc || "/placeholder.svg"}
                alt={`Image ${index + 1}`}
                className="w-16 h-16 object-contain rounded border cursor-pointer"
                onClick={() => handleImageClick(imgSrc)}
                onError={(e) => {
                  e.target.src = "./common/noimage.png";
                }}
              />
            ))}
          </div>
        </div>
      );
    } 

    else if (data.image && Array.isArray(data.image) && data.image.length > 0) {
      return (
        <div className="mb-4 text-start">
          <strong className="capitalize">Images:</strong>
          <div className="flex gap-2 mt-2 flex-wrap">
            {data.image.map((imgSrc, index) => (
              <img
                key={index}
                src={imgSrc || "/placeholder.svg"}
                alt={`Image ${index + 1}`}
                className="w-16 h-16 object-contain rounded border cursor-pointer"
                onClick={() => handleImageClick(imgSrc)}
                onError={(e) => {
                  e.target.src = "./common/noimage.png";
                }}
              />
            ))}
          </div>
        </div>
      );
    } 
    // Check if there's a single image field
    else if (data.image) {
      return (
        <div className="mb-4 text-start">
          <strong className="capitalize">Image:</strong>
          <div className="mt-2">
            <img
              src={data.image || "/placeholder.svg"}
              alt="Item"
              className="w-40 h-40 object-contain rounded border cursor-pointer"
              onClick={() => handleImageClick(data.image)}
              onError={(e) => {
                e.target.src = "./common/noimage.png";
              }}
            />
          </div>
        </div>
      );
    }
    // Check if images is a single string (not an array)
    else if (data.images && typeof data.images === 'string') {
      return (
        <div className="mb-4 text-start">
          <strong className="capitalize">Image:</strong>
          <div className="mt-2">
            <img
              src={data.images || "/placeholder.svg"}
              alt="Item"
              className="w-40 h-40 object-contain rounded border cursor-pointer"
              onClick={() => handleImageClick(data.images)}
              onError={(e) => {
                e.target.src = "./common/noimage.png";
              }}
            />
          </div>
        </div>
      );
    }
    
    return null;
  };

  // Function to render features section
  const renderFeatures = () => {
    // Case 1: feature is an array of objects
    if (data.feature && Array.isArray(data.feature) && data.feature.length > 0) {
      return (
        <div className="mb-6 text-start">
          <strong className="capitalize">Features:</strong>
          <div className="mt-2 space-y-4">
            {data.feature.map((feature, index) => (
              <div key={index} className="bg-gray-50 p-3 rounded border">
                <h4 className="font-bold mb-1">{feature.name}</h4>
                <p className="text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      );
    } 
    // Case 2: feature is a single object or primitive value
    else if (data.feature && typeof data.feature === 'object' && !Array.isArray(data.feature)) {
      return (
        <div className="mb-6 text-start">
          <strong className="capitalize">Feature:</strong>
          <div className="mt-2 bg-gray-50 p-3 rounded border">
            <h4 className="font-bold mb-1">{data.feature.name || 'Feature'}</h4>
            <p className="text-sm">{data.feature.description || JSON.stringify(data.feature)}</p>
          </div>
        </div>
      );
    }
    // Case 3: feature is a string or other primitive
    else if (data.feature) {
      return (
        <div className="mb-6 text-start">
          <strong className="capitalize">Feature:</strong>
          <div className="mt-2 bg-gray-50 p-3 rounded border">
            <p>{String(data.feature)}</p>
          </div>
        </div>
      );
    }
    
    return null;
  };

  // Function to render category info - handles both category and categoryId fields
  const renderCategory = (category) => {
    if (!category) return "N/A";
    
    // If category is an object with name property
    if (typeof category === 'object' && category !== null) {
      return category.name || "Unknown";
    }
    
    // If category is a string ID
    return String(category);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-admintext/50">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full max-h-[80vh] overflow-auto relative">
        {/* Close button at top right */}
        <button 
          onClick={onClose}
          className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center text-gray-500 hover:text-black rounded-full hover:bg-gray-100 transition-colors"
        >
          &times;
        </button>
        
        <h2 className="uppercase subheading3 mb-4 text-left font-bold">
          Details
        </h2>

        {/* Render images section */}
        {renderImages()}

        {/* Render icon if available */}
        {data.icon && (
          <div className="text-start mb-4 content">
            <strong className="capitalize">Icon:</strong>
            <img
              src={data.icon || "/placeholder.svg"}
              alt="Icon"
              className="w-16 h-16 object-contain rounded border cursor-pointer mt-2"
              onClick={() => handleImageClick(data.icon)}
              onError={(e) => {
                e.target.src = "./common/noimage.png";
              }}
            />
          </div>
        )}

        {/* Render features section */}
        {renderFeatures()}

        <div className="space-y-2 text-left content">
          {Object.entries(data).map(([key, value]) => {
            // Skip these fields as they're either handled separately or shouldn't be displayed
            if (
              [
                "_id",
                "__v",
                "isActive",
                "isDeleted",
                "images",
                "image", 
                "password",
                "icon",
                "subCategory",
                "feature", // Skip feature as it's handled separately
              ].includes(key)
            )
              return null;

            // Handle category and categoryId specially
            if (key === "category" || key === "categoryId") {
              const label = key === "category" ? "Category" : "Category Id";
              return (
                <div key={key} className="mb-2 content text-wrap break-words">
                  <strong className="capitalize">{label}:</strong>{" "}
                  {renderCategory(value)}
                </div>
              );
            }

            // Format date fields
            if (key === "date" || key === "dateOfBirth") {
              return (
                <div key={key} className="mb-2 content text-wrap break-words">
                  <strong className="capitalize">
                    {key.replace(/([A-Z])/g, " $1")}:
                  </strong>{" "}
                  {formatDateOnly(value)}
                </div>
              );
            } else if (["createdAt", "updatedAt", "timestamp"].includes(key)) {
              return (
                <div key={key} className="mb-2 content text-wrap break-words">
                  <strong className="capitalize">
                    {key.replace(/([A-Z])/g, " $1")}:
                  </strong>{" "}
                  {formatDate(value)}
                </div>
              );
            }

            // Handle colors array
            if (
              key === "colors" &&
              Array.isArray(value) &&
              value.length > 0 &&
              typeof value[0] === "string"
            ) {
              try {
                const parsedColors = JSON.parse(value[0]); // Parse the first element

                return (
                  <div key={key} className="mb-4 content">
                    <strong className="capitalize">
                      {key.replace(/([A-Z])/g, " $1")}:
                    </strong>
                    <div className="flex gap-2 mt-2">
                      {parsedColors.map((color, index) => (
                        <span
                          key={index}
                          className="w-6 h-6 rounded-full border"
                          style={{
                            backgroundColor: color.hex,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                );
              } catch (error) {
                console.error("Error parsing colors:", error);
                return null;
              }
            }

            // Handle all other fields - ensure we don't render objects directly
            return (
              <div key={key} className="mb-2 content text-wrap break-words">
                <strong className="capitalize">
                  {key.replace(/([A-Z])/g, " $1")}:
                </strong>{" "}
                {typeof value === "string" || typeof value === "number"
                  ? value
                  : typeof value === "object" && value !== null
                  ? JSON.stringify(value)
                  : String(value)}
              </div>
            );
          })}
        </div>

        <div className="flex justify-end gap-2 mt-4 content">
          <button
            onClick={onClose}
            className="px-4 buttonadmin border hover:text-bggray text-admintext rounded bg-bggray hover:bg-mehroon transition-colors"
          >
            Close
          </button>
        </div>
      </div>

      {/* Enlarged Image Modal */}
      {enlargedImage && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black bg-opacity-75">
          {/* Close Button */}
          <button
            onClick={closeEnlargedImage}
            className="absolute top-4 right-4 content font-bold text-primary hover:text-white transition duration-200"
          >
            &times;
          </button>

          {/* Enlarged Image */}
          <img
            src={enlargedImage || "/placeholder.svg"}
            alt="Enlarged"
            className="max-w-[90%] max-h-[90%] rounded shadow-lg"
            onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking the image
          />
        </div>
      )}
    </div>
  );
};

export default ViewModal;