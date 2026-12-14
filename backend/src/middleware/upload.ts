import path from "node:path";
import {randomUUID} from "node:crypto";
import multer from "multer";
import {uploadsDir} from "../config/path.ts";

const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"])


export const upload = multer({
    storage: multer.memoryStorage(), // keep the file in memory (req.file.buffer), not on disk
    limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
  // Not an allowed type? Skip the file; the controller will answer with an error
    fileFilter: (_req, file, cb) => cb(null, allowedTypes.has(file.mimetype)),
})
