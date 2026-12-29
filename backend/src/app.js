const express = require('express')
const app = express()
app.use(express.json())


/* require all routers here */
const authRouter = require('./routes/auth.route')
/* using all the routes here */
app.use("api/auth",authRouter)



module.exports = app