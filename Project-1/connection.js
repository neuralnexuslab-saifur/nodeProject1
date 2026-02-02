//Connection with Mongoose 

// const { default: mongoose } = require("mongoose")
// 
// mongoose.connect("mongodb://127.0.0.1:27017/youtube-app-1")
//   .then(() => console.log("MongoDb Connected"))
//   .catch((error) => console.log("Mongo Error", error))

  const mongoose = require("mongoose")

  async function connectMongoDb(url){
    return mongoose.connect(url) 
  }


   module.exports = {
    connectMongoDb
  }