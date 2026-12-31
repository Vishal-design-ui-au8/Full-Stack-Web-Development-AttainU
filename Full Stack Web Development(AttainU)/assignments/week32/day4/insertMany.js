const mongodb = require("mongodb");
const MongoClient = mongodb.MongoClient;
const connectionUrl = "mongodb://localhost:27017";
const databaseName = "aggregation";
let booksGenres = [
  "comic",
  "comedy",
  "action",
  "thriller",
  "horror",
  "science fiction",
];
let booksToInsert = [];
for (let i = 0; i < 10; i++) {
  booksToInsert.push({
    _id: i,
    title: `book-${i}`,
    genre: booksGenres[Math.floor(Math.random() * 5)],
    quantity: Math.floor(Math.random() * 5),
  });
}

MongoClient.connect(connectionUrl, { useNewUrlParser: true }, (err, client) => {
  if (err) {
    return console.log("Unable to connect to db");
  }
  const db = client.db(databaseName);
  console.log("connected to db");
  db.collection("books").insertMany(booksToInsert, (err, res) => {
    if (err) console.log("unable to connect to db");
    console.log("insertMany-------", res);
  });
});
