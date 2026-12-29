const mongoose = require('mongoose')

async function ConntectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("connected to database")
    }
    catch{
        console.log("unable to connect to Database",Error)
    }
}

module.exports = ConntectDB