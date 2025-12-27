const mongoose = require('mongoose')

const VerifySchema = new mongoose.Schema({
    UserId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    ExamId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Exam",
        required:true  
    },
    HallId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"HallTicket",
        required:true
    },
    isVerified:{
        type:Boolean,
        default:false,
        required:true
    }
},{
    timestamps:true
})

module.exports = mongoose.model("Verifications",VerifySchema)