const mongodb = require("mongodb");
const MongoClient = mongodb.MongoClient;
const connectionUrl = "mongodb://localhost:27017";
const databaseName = "aggregation";

MongoClient.connect(connectionUrl, { useNewUrlParser: true }, (err, client) => {
  if (err) {
    return console.log("Unable to connect to db");
  }
  const db = client.db(databaseName);
  console.log("connected to db");
  db.collection("books")
    .aggregate([
      {
        $match: {
          genre: "comedy",
        },
      },
      { $skip: 1 },
      { $limit: 1 },
    ])
    .toArray()
    .then((data) => console.log("data", data));

  db.collection("books")
    .aggregate([
      {
        $match: {
          genre: "comic",
          _id: { $lt: 1 },
        },
      },
    ])
    .toArray()
    .then((data) => console.log("data", data));
});
