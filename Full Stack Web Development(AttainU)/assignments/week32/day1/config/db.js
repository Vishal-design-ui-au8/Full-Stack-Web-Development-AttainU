const mongoose = require("mongoose");
const fs = require("fs")
const monogoURL = "mongodb://localhost:27017/attainu"
const City = require("../model/cities");

const citiesjson = JSON.parse(fs.readFileSync(__dirname+'/city.json',"utf-8"));

const InitiateMongoServer = async () => {
    try {
        await mongoose.connect(monogoURL, { useNewUrlParser: true })
        // await City.insertMany(citiesjson)
        await City.updateOne({'state':'Maharashtra'},{$set:{'name':'Mumbai'}})
        console.log("connected to db")
    } catch (e) {
        console.log(e)
        throw e;
    }

}

module.exports = InitiateMongoServer;