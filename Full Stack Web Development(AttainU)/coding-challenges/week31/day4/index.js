const express=require("express");
const app=express();
var fs=require("fs");
var https=require("https");
const resizer=require("node-image-resizer")

function saveImageToDisk(url, localPath) {
    var fullUrl=url;
    var file=fs.createWriteStream(localPath);
    var request=https.get(url, function(response) {
        response.pipe(file);
    });
}

const setup={
    all: {
        path:'./thumbnails/',
        quality: 80
    },
    versions: [ {
        quality: 100,
        prefix: 'cropped',
        width:50,
        height:50
    }]
};

(async () => {
    await resizer('./uploads/1608013246180.jpg', setup);
})();

saveImageToDisk("https://encrypted-tbn0.gstatic.com/images?q=tbn: ANd9GcQWZxqJ65p2YnxZ1Ddd5BTo2t1GQ1SFqJvb7jYaf54uNtftW9lMLg",
'./uploads/'+ Date.now()+'.jpg')

app.get("/", function(req,res) {
    res.status(200).send("Hello, this is chicken");
});

const PORT=9090;
app.listen(PORT, function() {
    console.log("app started");
});