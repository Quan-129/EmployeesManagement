import expess from "express";
import { employeesController } from "../controllers/index.js";
//Khai bao router
const router = expess.Router();
//Put: update, neu khong tim thay object thi khong lam gi ca
//Delete: xoa
//Get: lay du lieu
//Post: them du lieu
//Patch: cap nhat neu khong object thi tao moi

//Cau hinh route
router.post(
  "/login",
  body("email").isEmail(),
  body("password").isLength({ min: 6 }),
  employeesController.login
);

router.post("/register", employeesController.register);

router.get("/", employeesController.getAllEmployees);

router.get("/:id", employeesController.getEmployeeById);

router.patch("/", employeesController.updateEmployee);

export default router;
