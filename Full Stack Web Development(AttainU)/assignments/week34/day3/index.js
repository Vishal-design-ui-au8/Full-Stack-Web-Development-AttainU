const express = require('express');
const bodyParser = require('body-parser');
const fileUpload = require('express-fileupload');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(bodyParser.json());
//using fileupload
app.use(fileUpload());

app.post('/upload',(req, res) => {
    console.log("req---", req);
    const imageFile = req.files.file;
    console.log("imagefile properties---", imageFile.name);
    imageFile.mv(`${__dirname}/uploads/${imageFile.name}.jpg`,function(err, data){
        if(err) {
            return res.status(500).send(err)
        }
        res.json({file: `uploads/${imageFile.name}.jpg`})
    });
})

app.listen(8000, () => {
    console.log("app lisening to 8000")
})

//Normally files will be stored in amazon aws server(s3 bucket) 
//they will give us some url -> we will store url inside the database with a field named imageUrl
//Whenever front end requires an image we will give that url
//host(ipaddress)&port - 2 things matter between fromtend and backend
//2^16 -> 2^16 - 1