import mongoose from "mongoose";

const queriesSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
    },
    emailAddress: {
        type: String,
        required: true,
        match: [/.+\@.+\..+/, 'Please fill a valid email address']

    },
    phoneNumber: {
        type: String,
        required: true,
        match: [/^\+?[1-9]\d{1,14}$/, 'Please fill a valid phone number']
    },
    subject: {
        type: String,
        required: true,
        maxlength: 100,
    },
    service:{
        type: String,
        required: true,
        enum: ['Web Development', 'Mobile App', 'Data Science', 'Machine Learning', 'Other']
    },
    message:{
        type: String,
        required: true,
        maxlength: 1500,
    },
    status:{
        type: String,
        enum: ['New', 'In Progress', 'Resolved'],
        default: 'New'
    }
    
},{ timestamps: true});
const Queries = mongoose.model('Queries', queriesSchema);

export default Queries;
