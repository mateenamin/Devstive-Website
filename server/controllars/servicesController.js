import servicesModel from '../models/servicesModel.js';


const servicesController = {
  // Get all servicess
  getAllServices: async (req, res) => {
    try {
      const servicess = await servicesModel.find();
      res.json(servicess);
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
  },


  // Get services by ID
  getbyid: async (req, res) => {
    try {
      const id = req.params.id;
      const services = await servicesModel.findById(id); // ✅ capital B

      if (!services) {
        return res.status(404).json({ message: 'Services not found' });
      }

      res.status(200).json(services);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server error', error });
    }
  },


  // Create a new services
  createServices: async (req, res) => {
    const newServices = new servicesModel(req.body);
    try {
      const savedServices = await newServices.save();
      res.status(201).json(savedServices);
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
  },

  // Update a services
  updateServices: async (req, res) => {
    const id = req.params.id;
    try {
      const updatedServices = await servicesModel.findByIdAndUpdate(id, req.body, { new: true });
      if (!updatedServices) {
        return res.status(404).json({ message: 'Services not found' });
      }
      res.status(200).json(updatedServices);
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
  },

  // Delete a services
  deleteServices: async (req, res) => {
    const id = req.params.id;
    try {
      const deletedServices = await servicesModel.findByIdAndDelete(id);
      if (!deletedServices) {
        return res.status(404).json({ message: 'Services not found' });
      }
      res.status(200).json({ message: 'Services deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
  },

};
export default servicesController;
