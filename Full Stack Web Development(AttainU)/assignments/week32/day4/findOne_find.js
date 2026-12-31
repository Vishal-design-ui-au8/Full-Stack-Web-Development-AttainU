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
  //query for getting a single record
  db.collection("books").findOne(
    {
      _id: 1,
    },
    (err, book) => {
      if (err) return console.log("unable to fetch");
      console.log("book", book);
    }
  );

  //query for getting all the records from a collection using some filter/no filter
  db.collection("books")
    .find({ genre: "comic" })
    .toArray((err, books) => {
      if (err) return console.log("unable to fetch");
      console.log("books", books);
    });
});
