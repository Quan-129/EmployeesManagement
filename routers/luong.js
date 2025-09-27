import expess from "express";
import { luongController } from "../controllers/index.js";
//Khai bao router
const router = expess.Router();
//Put: update, neu khong tim thay object thi khong lam gi ca
//Delete: xoa
//Get: lay du lieu
//Post: them du lieu
//Patch: cap nhat neu khong object thi tao moi

//Cau hinh route

router.get("/", luongController.getAllEmployees);

router.get("/:id", luongController.getEmployeeById);

router.patch("/", luongController.updateEmployee);

export default router;
