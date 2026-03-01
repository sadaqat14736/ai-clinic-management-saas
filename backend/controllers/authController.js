const User = require("../models/user")
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")
require("dotenv").config()
// SIGNUP
const Signup = async (req, res) => {
    try{

        const { name, email, password } = req.body;

        if(!name || !email || !password ){
            return
            res.send({
                message: "Please fill all the fields"
            })
        }

        const existUser = await User.findOne({ email })
        if(existUser){
            return
            res.send({
                message: "User already exist"
            })
        }

        const salt = await bcrypt.genSalt(10)
        const hashed = await bcrypt.hash(password, salt)
        const user = await User.create({ name, email, password: hashed})
        res.status(201).send({
            message: "User created successfully",
            user: {
                name: user.name,
                email: user.email,
                password: user.password
            }
        });
    }catch(err) {
         return res.status(500).send({
            message: "signup failed internal err",
            err: err.message
        });
    };
};


const Login = async (req, res) => {
    try{
        const { email, password } = req.body;
        if(!email || !password ){
            returnres.send({
                message: "Fill all the fileds"
            })
        }

        const user = await User.findOne({ email })
        if(!user){
            return res.send({ message: "User not found" })
        };

        const matchPass = await bcrypt.compare(password, user.password)
        if(!matchPass){
            return res.send({
                message: "invalid credentialls"
            })
        };

        const token = jwt.sign({ id: user.id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            samsite: "lax",
            maxAge: 1 * 60 * 60 * 1000,
            secure: false
        })

         res.status(200).send({
            message: "login successfully",
            data: {
                token,
                role: user.role
            }
        })

    }catch (Err) {
        return res.status(500).send({
            message: "login failed",
            err: Err.message
        })
    }
};

const Logout = async (req, res) => {
    res.cookie("token", "")
    res.send({ message: "logout successfully" })
}

module.exports = { Signup, Login, Logout }