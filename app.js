const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const Listing = require("./models/listing.js");

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Connect to MongoDB
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}
main().then(() => {
  console.log("DB connected");
}).catch((err) => console.log(err));

// Home - Show all listings
app.get("/", async (req, res) => {
  const listings = await Listing.find({});
  res.render("index", { listings });
});

// New listing form
app.get("/listings/new", (req, res) => {
  res.render("new");
});

// Create - Save new listing to DB
app.post("/listings", async (req, res) => {
  const newListing = new Listing(req.body.listing || req.body);
  await newListing.save();
  res.redirect("/");
});

// Show - Show one listing
app.get("/listings/:id", async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("show", { listing });
});

// Edit form
app.get("/listings/:id/edit", async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("edit", { listing });
});

// Update - Update listing in DB
app.put("/listings/:id", async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndUpdate(id, req.body.listing);
  res.redirect(`/listings/${id}`);
});

// Delete - Delete listing from DB
app.delete("/listings/:id", async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndDelete(id);
  res.redirect("/");
});

app.listen(8080, () => {
  console.log("Server is listening to port 8080");
});