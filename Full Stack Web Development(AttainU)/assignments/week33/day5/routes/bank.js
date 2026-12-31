const express = require("express")
const router = express.Router()
const client = require("../db")
const TABLE = "bank"

router.post("/",(req,res) => {
  const {customerName,accountNumber,branch,deposit,loan,financialTransaction} = req.body;
  if(!customerName) {
    res.status(400).send({message:"please provide customer name"})
  }
  if(!accountNumber || !branch ) {
    res.status(400).send({message:"please provide necessary field"})
  }
  if(!deposit || !loan ) {
    res.status(400).send({message:"please provide necessary field"})
  }
  if(!financialTransaction ) {
    res.status(400).send({message:"please provide necessary field"})
  }

  client.query(`INSERT INTO ${TABLE} (customer_name, account_number, branch, deposit, loan,  financial_transaction) VALUES ($1, $2, $3, $4, $5, $6)`,[customerName, accountNumber, branch, deposit,loan, financialTransaction])
    .then((response) => {
    res.status(201).send(response)
  })
  .catch(err => err.status(500).send(err.message)) 
})

router.get("/",(req,res) => {
  // client.query(`SELECT id, name from customer`)
  //   .then(result => res.send(result.rows))
  //   .catch(err => err.status(500).send(err.message))
})

module.exports = router