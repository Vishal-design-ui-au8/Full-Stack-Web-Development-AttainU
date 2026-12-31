// for adding data inside the database

const { Db } = require("mongodb");

db.pep.insertMany([
    { _id:1,
      name:"Vishal",
      city:"Kakinada",
      isActive:true
    },
    {  _id:2,
        name:"sonu",
        city:"kotak",
        isActive:false
    },
    {  _id:3,
        name:"dinesh",
        city:"bhopal",
        isActive:true
    },
    {  _id:4,
        name:"yash",
        city:"noida",
        isActive:false
    }
])
// to see active person in this database
db.pep.aggregate([{$match:{isActive:true}}])
// to see deactive person in this database
db.pep.aggregate([{$match:{isActive:false}}])
