import mongoose from "mongoose";

const servicesSchema = new mongoose.Schema({
    iconUrl: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true,
        maxlength: 500,
    },
    iconColor: {
        type: String,
        required: true,
    },
    
},{ timestamps: true});
const Services = mongoose.model('Services', servicesSchema);

export default Services;
