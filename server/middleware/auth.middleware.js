import { ApiResponse } from "../utils/apiResponse.utils.js";
import jwt from "jsonwebtoken";
import userService from "../services/user.service.js"; // Import userService
import dotenv from "dotenv";
dotenv.config();

export const auth = async (req, res, next) => { // Async
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json(new ApiResponse(401, null, "No token provided"));
    }

    const token = authHeader.split(" ")[1];

    try {
         // 1. Verify JWT signature/expiry
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // 2. Verify token exists in DB and is active
        const validToken = await userService.verifyToken(token);
        if (!validToken) {
             return res.status(401).json(new ApiResponse(401, null, "Invalid or expired token (Session ended)"));
        }

        req.user = decoded;
        req.token = token; // Pass token to request for logout
        next(); 
    } catch (err) {
        return res.status(401).json(new ApiResponse(401, null, "Invalid or expired token"));
    }
};

