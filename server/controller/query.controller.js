import queryService from "../services/query.service.js";
import { ApiResponse } from "../utils/apiResponse.utils.js";
import { sendFormConfirmationEmails } from "../utils/email.utils.js";

const createQuery = async (req, res) => {
    try {
        const queryData = req.body;
        const query = await queryService.createQuery(queryData);
        
        // Send confirmation emails
        await sendFormConfirmationEmails(queryData, "Customer Inquiry");

        res.status(201).json(new ApiResponse(201, query, "Your query has been submitted successfully, we will get back to you soon."));
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
};

const getAllQuery = async (req, res) => {
    try {
        const querys = await queryService.getAllQuery();
        res.status(200).json(new ApiResponse(200, querys, "Querys fetched successfully"));
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
}; 
const updateQueryStatus = async (req, res) => {
    try {
        const { status } = req.body;

        // Validate status
        if (!['under_review', 'reviewed'].includes(status)) {
            return res.status(400).json(
                new ApiResponse(400, null, "Invalid status. Must be 'under_review' or 'reviewed'")
            );
        }

        const query = await queryService.updateQueryStatus(req.params.queryId, status);

        if (!query) {
            return res.status(404).json(new ApiResponse(404, null, "Query not found"));
        }

        res.status(200).json(
            new ApiResponse(200, query, "Query status updated successfully")
        );
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
};


const getQueryById = async (req, res) => {
    try {
        const query = await queryService.getQueryById(req.params.queryId); // Note: original used queryId param
        if (!query) {
            return res.status(404).json(new ApiResponse(404, null, "Query not found"));
        }
        res.status(200).json(new ApiResponse(200, query, "Query fetched successfully"));
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
};


const deleteQuery = async (req, res) => {
    try {
        const count = await queryService.deleteQuery(req.params.queryId);
        if (count === 0) {
            return res.status(404).json(new ApiResponse(404, null, "Query not found"));
        }
        res.status(200).json(new ApiResponse(200, null, "Query deleted successfully"));
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
};
export default {
    createQuery,
    getAllQuery,
    getQueryById,
    updateQueryStatus,
    deleteQuery
};
