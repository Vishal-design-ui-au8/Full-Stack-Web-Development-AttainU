const express = require("express");
const app = express();
const cloudinary = require("cloudinary").v2;
const bodyparser = require("body-parser");
app.use(bodyparser.json());
app.use(bodyparser.urlencoded({extnded : true}));

cloudinary.config({
    cloud_name: "divwzvjwp",
    api_key: "964493952559928",
    api_secret: "dG3pTsWBTJ5yolsHtoM3e5lF-BY"
});

app.get("/", (req, res) => {
    res.json({message: "Server is up and running"})
});

app.post("/image-upload", (req, res) => {
    const data = {
        image: req.body.image
    };
    cloudinary.uploader.upload(data.image).then((result) => {
        res.status(200).send({
            message: "success",
            result
        })
    }).catch(err => {
        message: "failure",
        err
    })
})

app.listen(8000, () => {
    console.log("RUnning on port 8000")
});

//stripe in payment gateway