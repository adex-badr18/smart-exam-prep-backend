import { Router } from "express";

const router = Router();

router.get('/dashboard', (req, res) => {
  // Handle protected route access
  res.send("Protected Dashboard endpoint");
});

export default router;