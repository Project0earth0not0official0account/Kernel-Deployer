import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  app.get("/kernel.bin", (req, res) => {
    const filePath = path.join(__dirname, "..", "bin", "kernel.bin");
    if (fs.existsSync(filePath)) {
      res.download(filePath, "kernel.bin");
    } else {
      res.status(404).json({ message: `Kernel binary not found at ${filePath}` });
    }
  });

  return httpServer;
}
