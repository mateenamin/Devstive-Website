import { Router } from "express";
import path from "path";
import fs from "fs";

const filePreview_router = Router();

filePreview_router.get("/businesses/:filename", (req, res) => {
  try {
    const { filename } = req.params;
    if (!filename) {
      return res.status(400).json({ message: "Filename is required" });
    }

    const filePath = path.join(process.cwd(), "uploads", "businesses", filename);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: "File not found" });
    }

    // Set proper headers based on file type
    const ext = path.extname(filename).toLowerCase();
    if ([".jpg", ".jpeg", ".png", ".gif"].includes(ext)) {
      res.contentType(`image/${ext.replace(".", "")}`);
    } else if ([".mp4", ".mov", ".avi", ".mkv"].includes(ext)) {
      res.contentType(`video/${ext.replace(".", "")}`);
    } else {
      res.contentType("application/octet-stream");
    }

    // Stream the file
    fs.createReadStream(filePath).pipe(res);
  } catch (error) {
    console.error("File preview error:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default filePreview_router;
