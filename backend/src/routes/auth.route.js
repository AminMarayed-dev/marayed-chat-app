import express from "express";

const router = express.Router();

router.get("/login", async (req, res) => {
  await res.send("login api");
});

export default router;
