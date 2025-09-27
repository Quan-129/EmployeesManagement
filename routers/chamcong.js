import expess from "express";
import { chamcongController } from "../controllers/index.js";
//Khai bao router
const router = expess.Router();
//Put: update, neu khong tim thay object thi khong lam gi ca
//Delete: xoa
//Get: lay du lieu
//Post: them du lieu
//Patch: cap nhat neu khong object thi tao moi

//Cau hinh route

router.get("/", chamcongController.getAllEmployees);

router.get("/:id", chamcongController.getEmployeeById);

router.patch("/", chamcongController.updateEmployee);

export default router;
