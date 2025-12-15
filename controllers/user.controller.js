import User from "../models/user.modal.js";

export const CreateUser=async(req,res)=>{
    try {
       const {id,name,dep,email,salary}=req.body;
         console.log(req.body)
    const newuser=await User.create({
        id,
        name,
        dep,
        email,
        salary
    })

    return res.status(201).json(newuser); 
    } catch (error) {
       console.log(error);
       return res.status(500).json({message:"error create user"});
    }

}



export const alluser=async (req,res) => {
    try {
        const alluser=await User.find({});
        return res.status(200).json(alluser);
    } catch (error) {
       console.log(error);
    }
}


export const getUserbyid=async (req,res) => {
    try {
        const {id}=req.params;
        const user=await User.findOne({id});
        if (!user) {
            return res.status(404).json({message:"User not found"});
        }
        return res.status(200).json(user);
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"error user search"});
    }
}

export const deletebyid=async (req,res) => {
    try {
        const {id}=req.params;
        const user=await User.deleteOne({id});

    return res.status(200).json({message:"User is delete successful"})
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:"error user delete"})
    }
}