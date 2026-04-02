import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.send("healthy!");
});

export default router;
