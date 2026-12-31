const express = require("express")
const app = express()
const cors = require("cors")
const bodyParser = require("body-parser")
const port = process.env.PORT || 9900

const client = require("./db")
const bankRouter = require("./routes/bank")




app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:false}))

app.use("/bank",bankRouter)

app.get("/",(req,res) => {
  res.status(200).send("Health is ok")
})

app.listen(port,(err) => {
  console.log(`Server is running on port ${port}`)
})