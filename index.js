import e from "express";
import 'dotenv/config'
import cors from "cors";
import helmet from "helmet";

import authRoutes from "./src/routes/authRoutes.js";
import protectedRoutes from "./src/routes/protectedRoutes.js";

const app = e();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(e.json());
app.use(e.urlencoded({ extended: true }));

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1", protectedRoutes);

app.get("/api/v1", (req, res) => {
  res.send("Welcome to the Exam Prep Backend!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.\nClick this link: http://localhost:${PORT}`);
});

export default app;