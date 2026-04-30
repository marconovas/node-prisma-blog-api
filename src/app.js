import express, { json } from "express";
import postRoutes from "./Routes/postRoutes.js";
import userRoutes from "./Routes/userRoutes.js";
const app = express();

app.use(express.json());

app.use("/posts", postRoutes);

app.use("/users", userRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Listening to port ${PORT}...`);
});