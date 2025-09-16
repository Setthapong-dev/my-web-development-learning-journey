import express from "express";


const app = express();
const port = 3000;


app.get("/", (req, res) => {
    const d = new Date();
    let day = d.getDay();
    let dt;
    let adv;

    if (day === 0 || day === 6) {
        dt = "Weakend";
        adv = "It's time to have fun";
    } else {
        dt = "Weakday";
        adv = "It's time to workhard";
    }
    res.render("index.ejs",
        { dayType: dt, advice: adv, }
    );
});

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});