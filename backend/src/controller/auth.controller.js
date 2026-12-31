const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')
const bcryjst = require('bcryptjs')

async function RegisterUserController(req,res) {
    const {username,email,password} = req.body

    if(!username||!email||!password){
        return res.status(401).json({
            message:"please provide username,email,password"
        })
    }

    const isExists = await userModel.findOne({
        email:email
    })
    if(isExists){
        return res.status(400).json({
            message:"user already already exists with this same email address",
            status:"failed"
        })
    }
    const user = await userModel.create({
        username,email,password
    })

    const token = jwt.sign({})

}

async function loginUserController(req,res){
    const {email,password} = req.body
    if(!email||!password){
        return res.status(401).json({
            message:"please provide the email and password"
        })
    }
    const isExists = userModel.findOne({
        email:email
    })
    if(!)
}
module.exports = {
    RegisterUserController
}