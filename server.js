const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const DATA_FILE = "buses.json";


app.get("/buses", (req,res)=>{

const buses = JSON.parse(fs.readFileSync(DATA_FILE));

res.json(buses);

});


app.post("/addBus",(req,res)=>{

const buses = JSON.parse(fs.readFileSync(DATA_FILE));

buses.push(req.body);

fs.writeFileSync(DATA_FILE,JSON.stringify(buses,null,2));

res.json({message:"Bus Added"});

});


app.delete("/deleteBus/:index",(req,res)=>{

const buses = JSON.parse(fs.readFileSync(DATA_FILE));

buses.splice(req.params.index,1);

fs.writeFileSync(DATA_FILE,JSON.stringify(buses,null,2));

res.json({message:"Bus Deleted"});

});


app.listen(3000,()=>{

console.log("Server running on http://localhost:3000");

});