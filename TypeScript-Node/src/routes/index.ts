import express from 'express';
import EmployeeController from '../controllers/EmployeeController';

const router = express.Router();

router.get("/employee", EmployeeController.getAllEngineers);
router.get("/employee/:id", EmployeeController.getEngineerById);
router.post("/employee", EmployeeController.createEngineer);
router.put("/employee/:id", EmployeeController.updateEngineer);
router.delete("/employee/:id", EmployeeController.deleteEngineer);


export default router;