const mongoose = require('mongoose')
const schema = mongoose.Schema // class Schema

const userSchema = new schema({
    name: String,
    email : String,
    password : String
})// schema define

const User = mongoose.model('User', userSchema)
module.exports = User;