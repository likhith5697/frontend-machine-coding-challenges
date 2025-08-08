import mongoose from "mongoose";

const EngineerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    }
},
    {
        timestamps: true
    }
)

export const EngineerModel = mongoose.model('Engineer', EngineerSchema)