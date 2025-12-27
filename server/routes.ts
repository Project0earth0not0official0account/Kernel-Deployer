import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import path from "path";
import fs from "fs";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  app.get("/kernel.bin", (req, res) => {
    const filePath = path.join(process.cwd(), "bin", "kernel.bin");
    if (fs.existsSync(filePath)) {
      res.download(filePath, "kernel.bin");
    } else {
      res.status(404).json({ message: "Kernel binary not found yet" });
    }
  });

  return httpServer;
}
