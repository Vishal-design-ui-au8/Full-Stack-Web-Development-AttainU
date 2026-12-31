import mongodb from "mongodb"
const MongoClient = mongodb.MongoClient
const url = "mongodb://localhost:27017"
var dbname = "manmohan"

const MainCall = {}

var output
MainCall.getData = (colName) => {
  MongoClient.connect(url,(err,db) => {
    if(err) throw err
    var dbobject = db.db(dbname)
    dbobject.collection(colName).find().toArray((err,res) => {
      if(err) throw err
      output = res
    })
  })
  return output
}

MainCall.postData = (colName,dbObj) => {
  MongoClient.connect(url,(err,db) => {
    if(err) throw err
    var dbObj = db.db(colName)
    dbObj.collection(colName).insert(dbObj,(err,result) => {
      if(err) throw err
      console.log("data added")
      db.close()
    })
  })
  let out = `Data inserted in ${colName}`
  return out
}

export default MainCall