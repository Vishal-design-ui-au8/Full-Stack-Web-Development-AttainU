const {Client} = require("pg")

const DB_URL = "postgresql://postgres:Sumitra@123@localhost:5432/banking"

const client = new Client ({
  connectionString:DB_URL
})


client.connect().then(() => {
  console.log("connected to DB")
}).catch(err => {
  console.log("err",err)
})

//create bank table
client.query(`CREATE TABLE IF NOT EXISTS bank (
  id serial PRIMARY KEY,
  created_at timestamp DEFAULT NOW(),
  updated_at timestamp DEFAULT NOW()
)`)



module.exports = client