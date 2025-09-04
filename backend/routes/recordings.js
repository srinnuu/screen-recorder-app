import express from "express";
import multer from "multer";
import path from "path";
import Recording from "../models/Recording.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

export default (db) => {
  const recordingModel = new Recording(db);

  router.post("/", upload.single("recording"), async (req, res) => {
    try {
      await recordingModel.add(req.file.filename, req.file.size);
      res.json({ success: true, filename: req.file.filename });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  router.get("/", async (req, res) => {
    const data = await recordingModel.getAll();
    res.json(data.map(r => ({
      ...r,
      url: `/uploads/${r.filename}`
    })));
  });

  router.get("/:id", async (req, res) => {
    const r = await recordingModel.getById(req.params.id);
    if (!r) return res.status(404).json({ error: "Not found" });
    res.sendFile(path.resolve(`uploads/${r.filename}`));
  });

  return router;
};