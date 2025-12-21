require('dotenv').config();
const mongoose = require('mongoose')

async function dbConnection(){
    await mongoose.connect(process.env.CONNECTION)
    console.log("DB Connected Successfuly")
}

module.exports = dbConnection