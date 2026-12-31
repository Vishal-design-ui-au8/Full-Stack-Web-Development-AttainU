const express = require("express") 
const app = express()
const User = require("./models/User")
const session = require("express-session")
const { authenticate } = require("passport")
const passport = require("passport")
const facebookStrategy = require("passport-facebook")
const port = process.env.PORT || 3000

app.use(passport.initialize())
app.use(passport.session())
app.use(session({secret:"thisissecretkey"}))

app.set("view engine","ejs")


passport.use(new facebookStrategy({
  
  clientID        : "193247062445263",
  clientSecret    : "39742271dbd5f436f68dd70c06e57b69",
  callbackURL     : "https://localhost:3000/facebook/callback",
  profileFields   : ['id','displayName','name','picture.type(large)','email']
  
},
function(token, refreshToken, profile, done) {
  
  console.log(profile)
  return done(null,profile)
}));

app.get("/",(req,res) => {
  res.render("inedx")
})

app.get('/auth/facebook',passport.authenticate('facebook',{scope:"email"}))

app.get('/facebook/callback',passport.authenticate('facebook',{
  successRedirect:"/profile",
  failureRedirect:"/failed"
}))

app.get("/profile",(req,res) => {
  res.status(200).send("You are a vaild user")
})

app.get("/failed",(req,res) => {
  res.status(200).send("Invalid user")
})

passport.serializeUser(function(user, done) {
  done(null, user);
});

passport.deserializeUser(function(id, done) {
  return done(null,id)
});


app.listen(port,(err) => {
  console.log(`Server is running on port ${port}`)
})
