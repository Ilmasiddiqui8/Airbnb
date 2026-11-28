const express = require("express");
const app = express();
app.use(express.urlencoded({ extended: true }));
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));

let listings = [
  { title: "Cozy Beach House", price: 2500, location: "Goa" },
  { title: "Mountain Cabin", price: 1800, location: "Manali" },
  { title: "City Apartment", price: 3000, location: "Delhi" },
];

app.get("/", (req, res) => {
  res.render("index", { listings });
});
app.post("/listings", (req, res) => {
  listings.push(req.body);
  res.redirect("/");
});
app.listen(8080, () => {
  console.log("Server is running on port 8080");
});