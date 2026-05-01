import express from "express";
import mongoose from "mongoose";

const app = express();
mongoose.connect("mongodb://localhost:27017/");

const authMiddleware = (req,res,next) => {
  const authHeader = req.headers["authorization"];
  if (authHeader === "admin123") {
    next();
  }else{
    res.status(402).send("Access Denied");
  }
};

app.get("/public", (req,res) =>{
  res.send("Public route");
});
app.get("/private", authMiddleware, (req,res)=>{
  res.send("Access given");
});

app.listen(3030,()=>{
  console.log("Server started on 3030");
});
