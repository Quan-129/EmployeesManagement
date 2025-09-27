// import { sum, multiply, subtract } from "./calculation.js";

// console.log("Server is starting...");

// console.log("Sum of 2 and 3 is: " + sum(2, 3));
// console.log("Product of 2 and 3 is: " + multiply(2, 3));
// console.log("Difference of 5 and 3 is: " + subtract(5, 3));
import express from "express";
import dotenv from "dotenv";
import {
  employeesRouter,
  managersRouter,
  chamcongRouter,
} from "./routers/index.js";

// Cau hinh env
dotenv.config();

// Khoi tao express
const app = express();
app.use(express.json()); //nhan du lieu dang json
const PORT = process.env.PORT;

//cau hinh middleware, co bao nhieu Routers thi goi het vao kem /namefile
app.use("/chamcong", chamcongRouter);
app.use("/luong", employeesRouter);
app.use("/managers", managersRouter);
app.use("/employees", employeesRouter);

// Cau hinh route
app.get("/", (req, res) => {
  res.send("Response from root route");
});

// Cau hinh port lang nghe
app.listen(PORT || 3000, async (req, res) => {
  console.log(`Server is running on port ${PORT}`);
});
