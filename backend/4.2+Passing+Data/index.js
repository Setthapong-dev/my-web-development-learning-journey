import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;
let nameLength = 0;
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.render("index.ejs", {nameLength: nameLength});
});

app.post("/submit", (req, res) => {
  const { fName, lName } = req.body;
  console.log(fName);
  console.log(lName);
  nameLength = fName.length + lName.length;
  res.redirect("/");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
