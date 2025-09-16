import express from "express";
import bodyParser from "body-parser";
import morgan from "morgan";
import { dirname } from "path";
import { fileURLToPath } from "url";
import { log } from "console";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;


app.use(bodyParser.urlencoded({extended: true}));
app.use(morgan('dev'));

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.post("/submit", (req, res) => {
  const {street, pet} = req.body;

  console.log('from info :', req.body);

  // ส่งข้อมูลกลับไปเป็น JSON
  res.send(`<h1>Your band name is : ${street}${pet}</h1>`);
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
