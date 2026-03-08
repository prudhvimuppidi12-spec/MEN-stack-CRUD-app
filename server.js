const express = require("express");
const mongoose = require("mongoose");

const app = express();
const Equipment = require("./models/Equipment");

app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/cricketDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));


// TEST ROUTE
app.get("/test",(req,res)=>{
    res.send("Server running");
});


// INDEX ROUTE (Read all)
app.get("/equipments", async(req,res)=>{
    const equipments = await Equipment.find();
    res.render("index",{equipments});
});


// NEW PAGE
app.get("/equipments/new",(req,res)=>{
    res.render("new");
});


// CREATE
app.post("/equipments", async(req,res)=>{
    const equipment = new Equipment(req.body);
    await equipment.save();
    res.redirect("/equipments");
});


// SHOW
app.get("/equipments/:id", async(req,res)=>{
    const equipment = await Equipment.findById(req.params.id);
    res.render("show",{equipment});
});


// EDIT PAGE
app.get("/equipments/:id/edit", async(req,res)=>{
    const equipment = await Equipment.findById(req.params.id);
    res.render("edit",{equipment});
});


// UPDATE (POST instead of PUT)
app.post("/equipments/:id/update", async(req,res)=>{
    await Equipment.findByIdAndUpdate(req.params.id,req.body);
    res.redirect("/equipments");
});


// DELETE (POST instead of DELETE)
app.post("/equipments/:id/delete", async(req,res)=>{
    await Equipment.findByIdAndDelete(req.params.id);
    res.redirect("/equipments");
});


app.listen(3000,()=>{
    console.log("Server started on port 3000");
});