//get booking
app.get("/booking", (req, res) => {
  var query = {};
  if (req.query.username) {
    query = { id: req.query.username };
  }
  db.collection("booking")
    .find(query)
    .toArray((err, result) => {
      if (err) throw err;
      res.status(200).send(result);
    });
});
//update booking status
app.put("/updatebooking", (req, res) => {
  db.collection("booking").update(
    { _id: req.body._id },
    {
      $set: {
        status: req.body.status,
      },
    },
    (err, result) => {
      if (err) {
        res.status(403).send("Error in response");
      } else {
        res.status(200).send("Data updated");
      }
    }
  );
});
//get users
app.get("/users", (req, res) => {
  db.collection("users")
    .find({})
    .toArray((err, result) => {
      if (err) throw err;
      res.status(200).send(result);
    });
});
