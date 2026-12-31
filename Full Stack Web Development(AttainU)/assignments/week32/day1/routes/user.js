const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const router = express.Router()
const auth = require("../middleware/auth")
const User = require('../model/User')

router.post('/signup', async (req, res) => {
    try {
        const { email, password } = req.body
        let user = await User.findOne({
            email
        })
        if (user) {
            return res.status(200).json({
                msg: "user exsists",
                code: 400
            })
        }
        user = new User({
            email, password
        })
        const salt = await bcrypt.genSalt(10)
        user.password = await bcrypt.hash(password, salt)
        await user.save()
        const payload = {
            user: {
                id: user.id
            }
        }
        jwt.sign(payload, "randomString", { expiresIn: 100000 }, (err, token) => {
            res.status(200).json({
                token,
                code: 200
            })
        })
    }
    catch (err) {
        console.log("err", err)
        res.status(500).json({
            message: "Error in Saving",
            code: 501
        })
    }
})

router.post("/login", async (req, res) => {
    const { email, password } = req.body
    try {
        let user = await User.findOne({ email });
        if (!user) {
            return res.status(200).json({
                message: "User not exists",
                code: 404
            })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) {
            return res.status(200).json({
                message: 'Incorrect Password',
                code: 402
            })
        }

        const payload = {
            user: {
                id: user.id
            }
        }
        jwt.sign(payload, "randomString", { expiresIn: 100000 }, (err, token) => {
            res.status(200).json({
                token,
                code: 200
            })
        })

    }
    catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Error in login",
            code: 502
        })
    }
})

router.get("/detail",auth,async (req,res)=>{
const user = await User.findById(req.user.id);
res.json(user)
})

module.exports = router