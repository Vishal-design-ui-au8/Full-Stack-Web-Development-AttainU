const mongodb = require("mongodb");
const MongoClient = mongodb.MongoClient;
const connectionUrl = "mongodb://localhost:27017";
const databaseName = "aggregation";

MongoClient.connect(connectionUrl, { useNewUrlParser: true }, (err, client) => {
  if (err) {
    return console.log("Unable to connect to db");
  }
  const db = client.db(databaseName);
  db.collection("books")
    .aggregate([
      {
        $group: {
          _id: "$genre",
          books: { $push: "$title" },
        },
      },
    ])
    .toArray()
    .then((data) => console.log("data-1", data));

  db.collection("books")
    .aggregate([
      {
        $group: {
          _id: "$genre",
          count: { $sum: 2 }, //count = 0; count = count + 2
        },
      },
    ])
    .toArray()
    .then((data) => console.log("data-2", data));

  db.collection("books")
    .aggregate([
      {
        $group: {
          _id: "$genre",
          books: { $first: "$title" },
        },
      },
    ])
    .toArray()
    .then((data) => console.log("data-3", data));

  console.log("connected to db");
});
