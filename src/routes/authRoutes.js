import express from "express";

const router = express.Router();

// Test route
router.get("/test", (req, res) => {
  res.send("Auth route working");
});

// Signup route
router.post("/signup", (req, res) => {
  console.log("Signup route hit");
  res.json({
    message: "Signup working",
    body: req.body
  });
});

export default router;
