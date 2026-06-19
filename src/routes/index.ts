import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  const name = "Israel Cardoso";
  const age = 33;

  res.json({ name, age });
});

export default router;
