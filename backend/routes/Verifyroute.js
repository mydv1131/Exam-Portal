const express = require('express')
const Verifymodel = require('../models/Verifymodel')
const router = express.Router()

// Add verification
router.post('/add', async (req, res) => {
    try {
        const { userid, examid, hallticket,isverified } = req.body

        // Check if already exists
        const existingverification = await Verifymodel.findOne({
            // UserId: userid,
            // ExamId: examid,
            HallId: hallticket
            // isVerified:isverified
        })

        if (existingverification) {
            return res.status(200).json({
                success: false,
                message: "Already Verified"
            })
        }

        // Create new verification
        await Verifymodel.create({
            UserId: userid,
            ExamId: examid,
            HallId: hallticket,
            isVerified: isverified
        })

        res.status(201).json({
            success: true,
            message: "Verified"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error occurred",
            details: error.message
        })
    }
})

// Get all verifications
router.get('/all', async (req, res) => {
    try {
        const result = await Verifymodel.find()
            .populate("UserId", "name email")
            .populate("ExamId", "examName venue")

        res.status(200).json({
            success: true,
            count: result.length,
            data: result
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server error occurred",
            details: error.message
        })
    }
})

module.exports = router