const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const methodOverride = require("method-override");
const morgan = require("morgan");
const mongoose = require("mongoose");
const path = require("path");

const PORT = process.env.PORT || 3000;
const app = express();


mongoose.connect(process.env.MONGODB_URI);
mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

const Clothes = require("./models/cloth.js");


app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
app.use(morgan("dev"));


app.set("view engine", "ejs");


app.get("/", (req, res) => {
  res.render("index.ejs");
});


app.get("/clothes", async (req, res) => {
  const clothes = await Clothes.find();
  res.render("clothes/index.ejs", { clothes });
});


app.get("/clothes/new", (req, res) => {
  res.render("clothes/new.ejs");
});


app.post("/clothes", async (req, res) => {
  req.body.inStock = req.body.inStock === "on";
  await Clothes.create(req.body);
  res.redirect("/clothes");
});


app.get("/clothes/:clothId", async (req, res) => {
  const cloth = await Clothes.findById(req.params.clothId);
  res.render("clothes/show.ejs", { cloth });
});


app.get("/clothes/:clothId/edit", async (req, res) => {
  const cloth = await Clothes.findById(req.params.clothId);
  res.render("clothes/edit.ejs", { cloth });
});


app.put("/clothes/:clothId", async (req, res) => {
  req.body.inStock = req.body.inStock === "on";
  const clothId = req.params.clothId;
  await Clothes.findByIdAndUpdate(clothId, req.body);
  res.redirect(`/clothes/${clothId}`);
});


app.delete("/clothes/:clothId", async (req, res) => {
  await Clothes.findByIdAndDelete(req.params.clothId);
  res.redirect("/clothes");
});


app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});