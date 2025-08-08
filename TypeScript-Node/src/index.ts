import e from "express";
import express from "express";
import mongoose from "mongoose";
import router from "./routes";

const app = express();
app.use(express.json());


const MONGO_URL = 'mongodb://127.0.0.1:27017';

mongoose.connect(MONGO_URL, {
    dbName: "devdb",

})
    .then(() => {
        console.log("Connected to DB");

    })
    .catch((error) => {
        console.error(error);

    })


app.use("/", router);


app.listen(4000, () => {
    console.log("Listening to port 4000");

})