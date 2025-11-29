import projectModel from '../models/projectModel.js';


const projectController = {
  // Get all projects
  getAllProjects: async (req, res) => {
    try {
      const projects = await projectModel.find();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
  },


  // Get project by ID
  getbyid: async (req, res) => {
    try {
      const id = req.params.id;
      const project = await projectModel.findById(id); // ✅ capital B

      if (!project) {
        return res.status(404).json({ message: 'Project not found' });
      }

      res.status(200).json(project);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server error', error });
    }
  },


  // Create a new project
  createProject: async (req, res) => {
    const newProject = new projectModel(req.body);
    try {
      const savedProject = await newProject.save();
      res.status(201).json(savedProject);
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
  },

  // Update a project
  updateProject: async (req, res) => {
    const id = req.params.id;
    try {
      const updatedProject = await projectModel.findByIdAndUpdate(id, req.body, { new: true });
      if (!updatedProject) {
        return res.status(404).json({ message: 'Project not found' });
      }
      res.status(200).json(updatedProject);
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
  },

  // Delete a project
  deleteProject: async (req, res) => {
    const id = req.params.id;
    try {
      const deletedProject = await projectModel.findByIdAndDelete(id);
      if (!deletedProject) {
        return res.status(404).json({ message: 'Project not found' });
      }
      res.status(200).json({ message: 'Project deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
  },

};
export default projectController;
