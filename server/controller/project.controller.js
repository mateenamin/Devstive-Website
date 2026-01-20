
import projectService from "../services/project.service.js";
import { ApiResponse } from "../utils/apiResponse.utils.js";

const createProject = async (req, res) => {
    try {
        const projectData = req.body;
        // Handle file upload path if exists (from original code)
        if (req.file) {
            projectData.imageurl = req.file.path.replace(/\\/g, "/");
        }
        // Handle techstack parsing if string (from original code)
        if (projectData.techstack && typeof projectData.techstack === "string") {
             try {
                projectData.techstack = JSON.parse(projectData.techstack);
             } catch (e) {
                 return res.status(400).json(new ApiResponse(400, null, "Invalid techstack format"));
             }
        }

        const project = await projectService.createProject(projectData);
        res.status(201).json(new ApiResponse(201, project, "Project created successfully"));
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
};

const getAllProjects = async (req, res) => {
    try {
        const projects = await projectService.getAllProjects();
        res.status(200).json(new ApiResponse(200, projects, "Projects fetched successfully"));
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
};

const getProjectById = async (req, res) => {
    try {
        const project = await projectService.getProjectById(req.params.projectId); // Note: original used projectId param
        if (!project) {
            return res.status(404).json(new ApiResponse(404, null, "Project not found"));
        }
        res.status(200).json(new ApiResponse(200, project, "Project fetched successfully"));
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
};

const updateProject = async (req, res) => {
    try {
        const projectData = req.body;
        if (req.file) {
            projectData.imageurl = req.file.path.replace(/\\/g, "/");
        }
        if (projectData.techstack && typeof projectData.techstack === "string") {
             try {
                projectData.techstack = JSON.parse(projectData.techstack);
             } catch (e) {
                 return res.status(400).json(new ApiResponse(400, null, "Invalid techstack format"));
             }
        }

        const project = await projectService.updateProject(req.params.projectId, projectData);
        if (!project) {
            return res.status(404).json(new ApiResponse(404, null, "Project not found"));
        }
        res.status(200).json(new ApiResponse(200, project, "Project updated successfully"));
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
};

const deleteProject = async (req, res) => {
    try {
        const count = await projectService.deleteProject(req.params.projectId);
        if (count === 0) {
            return res.status(404).json(new ApiResponse(404, null, "Project not found"));
        }
        res.status(200).json(new ApiResponse(200, null, "Project deleted successfully"));
    } catch (error) {
        res.status(500).json(new ApiResponse(500, null, error.message));
    }
};

export default { createProject, getAllProjects, getProjectById, updateProject, deleteProject };
