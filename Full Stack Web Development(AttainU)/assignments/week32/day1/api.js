const express = require("express");
const bodyparser = require("body-parser");
const cors = require("cors")
const InitiateMongoServer = require("./config/db")
const app = express()
const user = require('./routes/user')
const PORT = process.env.PORT||4000;

InitiateMongoServer();

app.use(bodyparser.json())
app.use(cors())

app.get("/",(req,res)=>{
    res.send(`server started at port ${PORT}`);
})
app.use("/user",user)
app.listen(PORT,(req,res)=>{
    console.log("Server is running")
})