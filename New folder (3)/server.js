const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/knotcharms")
.then(()=>console.log("DB Connected"))
.catch(err=>console.log(err));

// Models
const Product = mongoose.model("Product", {
  name: String,
  price: Number
});

const User = mongoose.model("User", {
  email: String,
  password: String
});

// Routes

// Get products
app.get("/products", async (req,res)=>{
  const data = await Product.find();
  res.json(data);
});

// Add product
app.post("/add-product", async (req,res)=>{
  const p = new Product(req.body);
  await p.save();
  res.send("Product Added");
});

// Register
app.post("/register", async (req,res)=>{
  const u = new User(req.body);
  await u.save();
  res.send("Registered Successfully");
});

// Login
app.post("/login", async (req,res)=>{
  const u = await User.findOne(req.body);
  if(u) res.send("Login Success");
  else res.send("Invalid Credentials");
});

// Start server
app.listen(5000, ()=>console.log("Server running on port 5000"));