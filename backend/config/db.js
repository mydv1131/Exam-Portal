const mongoose = require('mongoose')

const connectDb = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/exxam')
        console.log('Connected successfully to database')
    } catch (err) {
        console.log(err.message)
    }
}

module.exports = connectDb