const userModel = require("../models/userModel");
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken")

const { generateToken } = require("../utils/generateToken");


module.exports.registerUser = async (req, res) => {

    try {
        let { fullname, email, password } = req.body;

        let user = await userModel.findOne({ email })
        if (user) return res.status(500).send("user already registered!")

        bcrypt.genSalt(10, (err, salt) => {
            bcrypt.hash(password, salt, async (err, hash) => {
                if (err) return res.send(err.message);
                else {
                    let createUser = await userModel.create({
                        fullname,
                        email,
                        password: hash
                    })

                    let token = generateToken(createUser)
                    res.cookie("token", token)
                    res.send("User created successfully!")
                }
            })
        })
    } catch (err) {
        console.log(err.message);

    }

}



module.exports.loginUser = async (req, res) => {
    let { email, password } = req.body;

    let user = await userModel.findOne({ email });

    if (!user) return res.send("email and password incorrect");


    bcrypt.compare(password, user.password, (err, result) => {
        if (result) {
            let token = generateToken(user)
            res.cookie("token", token)
            res.send("You can login")
        } else {
            return res.send("Email and Password incorrect")
        }
    })
}