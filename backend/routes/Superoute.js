const express = require('express')
const SuperModel= require('../models/Supermodel')
const router = express.Router()

// add exam supervisior
router.get('/add',async (req,res)=>{
    try {
        const {examid, userid} =req.body

        if(!userid || !examid){
            res.status(400).json(
                {
                    error:"couldn't get data examId/userId"
                }
            )
        }

        const result = await SuperModel.create({
            examid,
            userid
        })

        res.status(200).json({
            success:true,
            message:"allotted the invigilator"
        })

    } catch (error) {
        res.status(400).json({
            error:"Error Ocuured while alloting the Invigilator"
        })
    }
})