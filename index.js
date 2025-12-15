import express from "express";
import userRoute from "./routes/user.route.js";
import dbconnect from "./config/db.js";

const app=express();

const PORT=6000;



app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/api/user",userRoute);

app.listen(PORT,()=>{   
   dbconnect();
    console.log("server is running on port "+PORT);
})