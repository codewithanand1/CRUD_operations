import express from "express";
import { alluser, CreateUser, deletebyid, getUserbyid } from "../controllers/user.controller.js";

const userRoute=express.Router();

console.log("kkkkkkkkkk")
userRoute.post("/c",CreateUser);

userRoute.get("/alluser",alluser);
userRoute.get("/userbyid/:id",getUserbyid);
userRoute.delete("/deletebyid/:id",deletebyid);

export default userRoute