const mongoose = require("mongoose")

const SuperSchema = new mongoose.Schema({
    Exam:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"exam",
        required:true
    },
    superId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required: true
    }
})

module.exports = mongoose.model("Super",SuperSchema)