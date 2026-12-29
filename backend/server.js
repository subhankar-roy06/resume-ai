require("dotenv").config()
const app = require('./src/app')
const ConntectDB = require('./src/config/database')


ConntectDB()


app.listen(3000, () => {
    console.log("server is running")
    })