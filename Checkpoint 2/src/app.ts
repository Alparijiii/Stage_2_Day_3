import express from "express";
import  { router } from "./routes/post";

const app = express();

app.use(express.json());
app.use(express.static("public"));
app.use("/api/v1", router);


app.listen(process.env.PORT, ()=> {
    console.log(`Server is running at http://localhost:3000`);
});