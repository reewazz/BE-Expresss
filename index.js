import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import { connectDB } from "./database/db.js";
import blogRoutes from "./routes/blogRoutes.js"
import categoryRoutes from "./routes/categoryRoutes.js"
import authRoutes from "./routes/authRoutes.js"

const app = express();



app.use(cors())
app.use(express.json());


dotenv.config();
connectDB();

app.post("/hello", (req, res) => {
  console.log(req.body);
  const body = req.body;
  res.send(`the auhtor is  ${req.body.author}`);
});

app.get("/class", (req, res) => {
  res.json([{ name: "riwaj ", address: "lagankhel" }]);
});

app.get("/about/:id", (req, res) => {
 try{
     console.log(req.params.id);
  res.send(`This is about ${req.params.id}`);
 }
 catch(error){
     console.error(error)
 }
});

app.listen(8000, () => {
  console.log("Server is running on http://localhost:8000");
});

// app.post("/blog/create", async (req, res) => {
//   try {
//    const createdBlog = await Blog.create(req.body);
//     res.json(createdBlog)
//   } catch (error) {
//     console.error(error);
//     res.sendStatus(400);
//   }
// });

app.use("/blog",blogRoutes)
app.use("/category",categoryRoutes)
app.use("/auth",authRoutes)





