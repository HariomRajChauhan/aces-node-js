const mongoose = require('mongoose')
const schema = mongoose.Schema // class Schema

// tables defined
const blogSchema = new schema({
    title: String,
    subtilte : String,
    description : String
})// schema define

const Blog = mongoose.model('Blog',blogSchema)
module.exports = Blog;