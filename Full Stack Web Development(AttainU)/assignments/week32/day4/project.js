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
  //Hides the field
  db.collection("books")
    .aggregate([{ $project: { title: 1, genre: 1, _id: 0 } }])
    .toArray()
    .then((data) => console.log("data - 1", data));

  db.collection("books")
    .aggregate([{ $project: { title: 1, type: "$genre", _id: 0 } }])
    .toArray()
    .then((data) => console.log("data - 2", data));

  db.collection("books")
    .aggregate([
      {
        $project: {
          title: 1,
          type: "$genre",
          _id: 0,
          name: {
            $concat: ["title: ", "$title", "genre: ", "$genre"],
          },
        },
      },
    ])
    .toArray()
    .then((data) => console.log("data - 3", data));
});
