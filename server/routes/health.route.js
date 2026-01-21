import express from "express";

const router = express.Router();

router.get("/", (req, res) => {
  res.send({ status: "Server is running" });
});

export default router;