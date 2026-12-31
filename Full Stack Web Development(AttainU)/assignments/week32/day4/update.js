const mongodb = require("mongodb");
const MongoClient = mongodb.MongoClient;
const connectionUrl = "mongodb://localhost:27017";
const databaseName = "aggregation";

MongoClient.connect(connectionUrl, { useNewUrlParser: true }, (err, client) => {
  if (err) {
    return console.log("Unable to connect to db");
  }
  console.log("connected to db");
  db.collection("books").updateOne({ _id: 1 }, { $set: { genre: "comic" } });
  db.collection("books").updateOne({ _id: 1 }, { $inc: { quantity: 1 } });

  db.collection("books").updateOne(
    { _id: 1 },
    { $set: { genre: "comic" } },
    { upsert: true }
  );
});
