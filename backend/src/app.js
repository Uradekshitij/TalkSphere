import express from "express";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.routes.js";
import postRoutes from "./routes/post.route.js"
import cors from "cors"
import bodyParser from "body-parser";

const app = express();
app.use(express.json());
app.use(cors({
    origin: ["http://localhost:5173",'http://localhost:5174'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(cookieParser());

app.get("/",(req, res) => {
    res.send("Hello from HOME");
});
app.use("/api/auth", authRoutes)
app.use("/api",postRoutes);


export default app;