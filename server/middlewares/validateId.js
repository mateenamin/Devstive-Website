import mongoose from "mongoose";

const validateObjectId = (req, res, next) => {
  const { id } = req.params;

  // Check if valid ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid ID format" });
  }

  next(); // pass to next middleware / controller
};

export default validateObjectId;
