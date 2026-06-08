import express from "express";
import axios from "axios";
import bodyParser from "body-parser";
import dotenv from "dotenv";

dotenv.config();

const API_URL ="https://holidays.abstractapi.com/v1/";

const app = express();
const port = 3000;
app.use(express.static("public"));
app.set("view engine", "ejs");
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use((req, res, next) => {
    res.locals.date = new Date();
    next();
})

const API_KEY = process.env.API_KEY;
console.log(API_KEY);

app.get("/", async (req, res) => {
    try{
        const result = await axios.get(API_URL, {
        params: {
            api_key: API_KEY,
            country: "US",
            year: "2026",
            month: "12",
            day: "25",
        }
    })
    const data = result.data;
    res.render("index.ejs", {
        content: data,
    });
    } catch (error){
        console.log(error.response.data);
    }
});






app.listen(port, () => {
    console.log("Server running on port " + port);
});