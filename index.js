import express from "express";
import dotenv from "dotenv";
import AuthRouter from "./routes/Auth.js";
import cors from "cors"
import cookieParser from "cookie-parser";
// import users from "./model/Auth.js"; 
const app = express();
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
dotenv.config();
app.use(cookieParser());

app.use("/api/auth",AuthRouter);


app.listen(8080, () => {
    console.log("Server is listening...");
});