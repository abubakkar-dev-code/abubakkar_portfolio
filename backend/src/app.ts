import express from "express";
import notFound from "./middleware/not-found.middleware.js";
import profileRouter from "./routes/profile.routes.js";
import skillRouter from "./routes/skill.routes.js";
import categoryRouter from "./routes/category.routes.js";
import projectRouter from "./routes/project.routes.js";
import experienceRouter from "./routes/experience.route.js";
import educationRouter from "./routes/education.routes.js";
import errorMiddleware from "./middleware/error-middleware.js";
import fileUploadsRouter from "./routes/file.uploads.routes.js";
import contactRoutes from "./routes/contact.route.js";
import cors from "cors";

const app = express();
const allowedOrigins = [
  "http://127.0.0.1:5500",
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  ...(process.env.FRONTEND_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
];
app.use(express.json());
app.use(cors({ origin: allowedOrigins }));
app.use("/api/profile", profileRouter);
app.use("/api/category", categoryRouter);
app.use("/api/skill", skillRouter);
app.use("/api/projects", projectRouter);
app.use("/api/experience", experienceRouter);
app.use("/api/education", educationRouter);
app.use("/api/uploads", fileUploadsRouter);
app.use("/api/contact", contactRoutes);
app.use("/not-found", notFound);
app.use(errorMiddleware);
export default app;
