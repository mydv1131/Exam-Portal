const mongoose = require('mongoose')

const RexamSchema = new mongoose.Schema({
    Examid:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"Exam",
        required:true
    },
    Userid:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }
},
{
    timestamps:true
})
module.exports = mongoose.model("RegisteredExam",RexamSchema)