const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const validator = require('validator')
// create schema for a user

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase: true,
        validate: [validator.isEmail, 'Please provide a valid email']
    },
    phone:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
    },
    isActive:{
        type:Boolean,
        default:true
    },
    isAdmin:{
        type:Boolean,
        default:false
    },
    isSupervisor:{
        type:Boolean,
        default:false
    }

})

module.exports = mongoose.model('User',userSchema)