import express from "express";
import { uploadMaterial, getAllMaterials } from "../controllers/materialController.js";
import { isAuth, isAdmin } from "../middlewares/isAuth.js";
import { uploadFiles } from "../middlewares/multer.js";

const router = express.Router();

router.post("/upload", isAuth, isAdmin, uploadFiles, uploadMaterial);
router.get("/all", isAuth, isAdmin, getAllMaterials);

export default router;
