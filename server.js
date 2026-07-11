const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let latestData = {
    temperature: 0,
    humidity: 0,
    pressure: 0,
    gas: 0,
    time: ""
};

app.get("/", (req, res) => {
    res.send("EnviroSense Backend Running");
});

app.post("/sensor", (req, res) => {

    latestData = {
        ...req.body,
        time: new Date().toLocaleString()
    };

    console.log(latestData);

    res.json({
        success: true,
        message: "Data Received"
    });

});

app.get("/sensor", (req, res) => {
    res.json(latestData);
});

app.listen(process.env.PORT || 5000, () => {
    console.log("Server Running");
});