import mongoose from "mongoose";
const userSchema=mongoose.Schema({
    id:{
        type:Number,
        required:true
    },
    name:{
      type:String
    },
    dep:{
        type:String
    },
    email:{
        type:String
    },
    salary:{
        type:Number
    }
})

const User=mongoose.model("user",userSchema);

export default User

