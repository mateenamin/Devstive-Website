
import activityLogService from "../services/activityLog.service.js";
import { ApiResponse } from "../utils/apiResponse.utils.js";

const getAllLogs = async (req, res) => {
    try {
        const logs = await activityLogService.getAllLogs();
        res.status(200).json(new ApiResponse(200, logs, "Activity logs retrieved successfully"));
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
};

export default {
    getAllLogs
};
