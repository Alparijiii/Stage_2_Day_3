import express from "express";
import  { router } from "./routes/product";

const app = express();

app.use(express.json());
app.use(express.static("public"));
app.use("/api/v1", router);


app.listen(process.env.PORT, ()=> {
    console.log(`Server is running at http://localhost:4000`);
});