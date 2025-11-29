import queriesModel from '../models/queriesModal.js';


const queriesController = {
  // Get all queries
  getAllQueries: async (req, res) => {
    try {
      const queries = await queriesModel.find();
      res.json(queries);
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
  },


  // Get queries by ID
  getbyid: async (req, res) => {
    try {
      const id = req.params.id;
      const queries = await queriesModel.findById(id); // ✅ capital B

      if (!queries) {
        return res.status(404).json({ message: 'Queries not found' });
      }

      res.status(200).json(queries);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server error', error });
    }
  },


  // Create a new queries
  createQueries: async (req, res) => {
    const newQueries = new queriesModel(req.body);
    try {
      const savedQueries = await newQueries.save();
      res.status(201).json(savedQueries);
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
  },

  // Update a queries
  updateQueries: async (req, res) => {
    const id = req.params.id;
    try {
      const updatedQueries = await queriesModel.findByIdAndUpdate(id, req.body, { new: true });
      if (!updatedQueries) {
        return res.status(404).json({ message: 'Queries not found' });
      }
      res.status(200).json(updatedQueries);
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
  },

  // Delete a queries
  deleteQueries: async (req, res) => {
    const id = req.params.id;
    try {
      const deletedQueries = await queriesModel.findByIdAndDelete(id);
      if (!deletedQueries) {
        return res.status(404).json({ message: 'Queries not found' });
      }
      res.status(200).json({ message: 'Queries deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Server Error' });
    }
  },

};
export default queriesController;
