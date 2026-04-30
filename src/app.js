import express, { json } from "express";
import postRoutes from "./Routes/postRoutes.js";
const app = express();

app.use(express.json());

app.use("/posts", postRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Listening to port ${PORT}...`);
});