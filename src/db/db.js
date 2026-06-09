const mongoose = require("mongoose");

async function connectDB(){
        await mongoose.connect("mongodb+srv://yash-priv:yash@yt-tutorial-backend.hpgf3ib.mongodb.net/");

        console.log("connected to db");
        
}

module.exports = connectDB
