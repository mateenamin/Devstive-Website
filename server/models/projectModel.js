import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
    imageUrl: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true
    },
    headline: {
        type: String,
        required: true,
        maxlength: 100,
    },
    description: {
        type: String,
        required: true,
        maxlength: 500,
    },
    technologies:{
        type: [String],
        required: true,
    },
    liveurl: {
        type: String,
        required: true,
    },
    category:{
        type: String,
        required: true,
        enum: ['Web Development', 'Mobile App', 'Data Science', 'Machine Learning', 'Other']
    }
},{ timestamps: true});
const Project = mongoose.model('Project', projectSchema);

export default Project;
