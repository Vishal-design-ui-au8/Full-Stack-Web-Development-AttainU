const express = require("express")
const app = express()
const bodyParser = require("body-parser")
const path = require("path")
const cons = require("consolidate")
const dust = require("dustjs-helpers")
const pg = require("pg")
const port = process.env.PORT || 9000

const DB_URL = "postgres://postgres:Sumitra@123@localhost/receipe"

app.engine("dust",cons.dust)

app.set("view engine","dust")
app.set("views",__dirname+"/views")

app.use(express.static(path.join(__dirname,"public")))
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({extended:false}))

app.get("/",(req,res) => {
  pg.connect(DB_URL,(err,client,done) => {
    if(err) {
      return console.err("err fetching client from pool",err)
    }
    client.query("SELECT * FROM receipe",(err,result) => {
      if(err) {
      return console.err("err running query",err)
      }
      res.render("index",{receipe:result.rows})
      done();
    })
  })
})

app.listen(port,(err) => {
  console.log(`Server is running on port ${port}`)
})