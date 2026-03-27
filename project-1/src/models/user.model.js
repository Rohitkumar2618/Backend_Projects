const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({

    username:{
        type: String,
        unique:[true,"Username already exists"],
        require:[true,"Username is required"]
    },

    email:{

         type: String,
        unique:[true,"Username already exists"],
        required:[true,"Username is required"]
    },

    password:{
        type:String,
        required:[true,"Password is required"]
    },

    bio:String,
    profileImage:{
        type:String,
        default:"https://ik.imagekit.io/okmr9wiby/default%20user_profile.avif"
    }

})


const userModel = mongoose.model("users",userSchema)

module.exports = userModel



