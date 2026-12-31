const { response } = require("express")
const express = require("express")
const router = express.Router()
const client = require("../db")

router.post("/",(req,res) => {
  const {number} = req.body
  if(!number) {
    res.status(400).send({message:"Enter valid account number"})
  }
  client.query(`INSERT INTO account (number) VALUES($1)`,[number])
    .then((response) => {
      res.status(200).send(response)
    })
    .catch(err => err.status(500).send(err.message))
})

module.exports = router