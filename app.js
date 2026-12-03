const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));

let listings = [
  { id: 1 , title: "Cozy Beach House", price: 2500, location: "Goa" },
  { id: 2 , title: "Mountain Cabin", price: 1800, location: "Manali" },
  { id: 3 , title: "City Apartment", price: 3000, location: "Delhi" },
];

app.get("/", (req, res) => {
  res.render("index", { listings });
});
app.post("/listings", (req, res) => {
let newListing = req.body.listing;
newListing.id = Date.now();
newListing.price = Number(newListing.price);
listings.push(newListing);
  res.redirect("/");
});
app.get("/listings/:id", (req, res) => {
  let { id } = req.params;
  let listing = listings.find((l) => l.id == id);
  res.render("show", { listing });
});
app.listen(8080, () => {
  console.log("Server is running on port 8080");
});