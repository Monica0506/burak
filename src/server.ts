//import moment from "moment"; //const moment=require("moment");
import dotenv from 'dotenv';
dotenv.config();

import mongoose from 'mongoose';
import app from "./app"

import { containsOperation } from './../node_modules/sift/src/core';
mongoose.connect(process.env.MONGO_URL as string, {}).then(data => {
    console.log("MongoDB connection succeed")
    const PORT = process.env.PORT ?? 3003
    app.listen(PORT, function () {
        console.log(`the server is running successfully on port:  ${PORT}`)
    })
}).catch(err => console.log("ERROR on connection MongoDB", err))

