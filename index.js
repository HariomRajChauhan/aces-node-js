// load environment variables
require('dotenv').config();

// express include for html part
const express = require('express');
const app = express();

// database connection
const dbConnection = require('./database/connection')
dbConnection();

//user and blogs models
const Blog = require('./models/blogModels')
const User = require('./models/userModels')

// for hashing the password
const bcrypt = require('bcrypt')

// this allowed node to read data
app.use(express.json());


app.get('/', (req, res) => {
    res.send("Hello world");
    console.log(req.body)
})

app.get('/about', (req, res) => {
    res.json({
        name: "Hari",
        address: "Birgunj",
        age: 20
    })
})

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`server started at port ${PORT}`);
})