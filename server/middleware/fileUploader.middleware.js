import multer from "multer";
import path from "path";
import fs from "fs";

/**
 * Create a reusable multer uploader
 * Supports multiple images and single video
 */
const createUploader = ({
  folder = "uploads",
  maxSizeMB = 5,
  allowedImageTypes = ["jpg", "jpeg", "png", "gif"],
  allowedVideoTypes = ["mp4", "mov", "avi", "mkv"],
} = {}) => {
  // Ensure folder exists
  if (!fs.existsSync(folder)) {
    fs.mkdirSync(folder, { recursive: true });
    console.info(`Folder created: ${folder}`);
  }

  // Storage configuration
  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, folder);
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, uniqueSuffix + path.extname(file.originalname));
    },
  });

  // File filter for images and video
  const fileFilter = (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase().replace(".", "");

    if (allowedImageTypes.includes(ext) || allowedVideoTypes.includes(ext)) {
      cb(null, true);
    } else {
      cb(
        new Error(
          `File type ${ext} not allowed. Allowed image types: ${allowedImageTypes.join(
            ", "
          )}; video types: ${allowedVideoTypes.join(", ")}`
        )
      );
    }
  };

  const limits = {
    fileSize: maxSizeMB * 1024 * 1024, // MB → bytes
  };

  return multer({ storage, fileFilter, limits });
};

export default createUploader;
