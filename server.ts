import express from "express";
import { createServer as createViteServer } from "vite";
import { PrismaClient } from "@prisma/client";
import cookieParser from "cookie-parser";
import cors from "cors";
import { createServer } from "http";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";

// Fix for __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const prisma = new PrismaClient();

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: "*", // In production, restrict this
      methods: ["GET", "POST"]
    }
  });
  
  const PORT = 3000;

  app.use(express.json());
  app.use(cookieParser());
  app.use(cors());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // --- Auth Routes ---
  app.post("/api/auth/register", async (req, res) => {
    try {
      const { name, email, password, role } = req.body;
      
      const existingUser = await prisma.user.findUnique({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ error: "User already exists" });
      }

      // Simple hash for demo (in production use bcryptjs properly with salt)
      // const hashedPassword = await bcrypt.hash(password, 10);
      // For this environment, I'll just store it plain text or simple hash to avoid bcrypt issues if native bindings fail, 
      // but I installed bcryptjs which is pure JS, so it should be fine.
      const bcrypt = await import("bcryptjs");
      const hashedPassword = await bcrypt.hash(password, 10);

      const user = await prisma.user.create({
        data: {
          name,
          email,
          password: hashedPassword,
          role: role || "client",
        },
      });

      const jwt = await import("jsonwebtoken");
      const token = jwt.default.sign({ userId: user.id, role: user.role }, "SECRET_KEY", { expiresIn: "7d" });

      res.cookie("token", token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 });
      res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token });
    } catch (error) {
      console.error("Register error:", error);
      res.status(500).json({ error: "Registration failed" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      const user = await prisma.user.findUnique({ where: { email } });

      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const bcrypt = await import("bcryptjs");
      const validPassword = await bcrypt.compare(password, user.password);

      if (!validPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const jwt = await import("jsonwebtoken");
      const token = jwt.default.sign({ userId: user.id, role: user.role }, "SECRET_KEY", { expiresIn: "7d" });

      res.cookie("token", token, { httpOnly: true, maxAge: 7 * 24 * 60 * 60 * 1000 });
      res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role }, token });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Login failed" });
    }
  });

  app.get("/api/auth/me", async (req, res) => {
    try {
      const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
      if (!token) return res.status(401).json({ error: "Not authenticated" });

      const jwt = await import("jsonwebtoken");
      const decoded = jwt.default.verify(token, "SECRET_KEY") as any;
      
      const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
      if (!user) return res.status(401).json({ error: "User not found" });

      res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
    } catch (error) {
      res.status(401).json({ error: "Invalid token" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    res.clearCookie("token");
    res.json({ message: "Logged out" });
  });

  // --- Admin Routes ---
  app.get("/api/admin/clients", async (req, res) => {
    try {
      const clients = await prisma.user.findMany({
        where: { role: "client" },
        select: { id: true, name: true, email: true },
      });
      res.json(clients);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch clients" });
    }
  });

  app.post("/api/admin/projects", async (req, res) => {
    try {
      const { name, userId, plan, dueDate, status, notes } = req.body;
      
      const project = await prisma.project.create({
        data: {
          name,
          userId,
          plan,
          dueDate: dueDate ? new Date(dueDate) : null,
          status: status || "active",
          notes,
        },
        include: { user: true },
      });

      // Send email notification
      // In a real app, use nodemailer with actual credentials
      console.log(`[Email] Sending 'Project Created' email to ${project.user.email} for project ${project.name}`);
      
      // Mock email sending for now as we don't have SMTP creds
      // const nodemailer = await import("nodemailer");
      // const transporter = nodemailer.createTransport({ ... });
      // await transporter.sendMail({ ... });

      res.json(project);
    } catch (error) {
      console.error("Create project error:", error);
      res.status(500).json({ error: "Failed to create project" });
    }
  });

  // --- Socket.io ---
  io.on("connection", (socket) => {
    console.log("A user connected", socket.id);
    
    socket.on("join_project", (projectId) => {
      socket.join(projectId);
    });

    socket.on("send_message", (data) => {
      // Broadcast to project room
      io.to(data.projectId).emit("receive_message", data);
    });

    socket.on("disconnect", () => {
      console.log("User disconnected", socket.id);
    });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
