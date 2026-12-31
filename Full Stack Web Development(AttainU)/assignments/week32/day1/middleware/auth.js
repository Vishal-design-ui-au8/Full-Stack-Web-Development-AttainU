const jwt = require("jsonwebtoken");

module.exports = function(req,res,next){
    const token = req.header.token;
    if(!token){
        return res.status(401).json({message:"Auth Error"})
    }
    try{
        const decoded = jwt.verify(token,"randomString")
        req.user = decoded.user;
        next()
    }
    catch(e){
        console.error(e)
        return res.status(500).json({
            message:"Error in Fetching"
        })
    }
}