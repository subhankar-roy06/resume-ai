const express = require('express')
const authController = require('../controller/auth.controller')
const authRouter = express.Router()

authRouter.post("/register",authController.RegisterUserController)



module.exports = authRouter