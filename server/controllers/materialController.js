import TryCatch from "../middlewares/TryCatch.js";
import { Material } from "../models/Material.js";

export const uploadMaterial = TryCatch(async (req, res) => {
  const { title, description, courseId } = req.body;
  const file = req.file;

  if (!file) {
    return res.status(400).json({ message: "No file uploaded" });
  }

  const material = await Material.create({
    title,
    description,
    file: file.path,
    course: courseId,
  });

  res.status(201).json({
    message: "Material uploaded successfully",
    material,
  });
});

export const getAllMaterials = TryCatch(async (req, res) => {
  const materials = await Material.find().populate("course");
  res.json({ materials });
});
