import { Router } from "express";

const router = Router();

router.get("/:from/:to", (req, res) => {
  const { from, to } = req.params;

  res.json({
    flight: {
      from: from.toUpperCase(),
      to: to.toUpperCase(),
      price: 2000,
    },
  });
});

export default router;
