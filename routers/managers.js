import express from "express";
import { body, validationResult } from "express-validator";
import { managersController } from "../controllers/index.js";
//Khai bao router
const router = express.Router();
//Cau hinh route
//Put: update
//Delete: xoa
//Get: lay du lieu
//Post: them du lieu
router.post(
  "/login",
  body("email").isEmail(),
  body("password").isLength({ min: 6 }),
  managersController.login
);

router.post(
  "/register",
  body("email").isEmail(),
  body("password").isLength({ min: 6 }),
  managersController.register
);

router.get("/", managersController.getAllEmployees);

router.get("/:id", managersController.getEmployeeById);

router.patch("/", managersController.updateEmployee);

router.post("/", managersController.insertEmployee);

router.post("/delete", managersController.deleteEmployee);

export default router;
