import express from "express";
import { createMovie } from "../controllers/movie.controller.js";
import { authMiddleWare } from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(authMiddleWare);

// Routes
router.post("/", createMovie);

router.get("/", (req, res) => {
  res.send({ httpMethod: "GET", message: "Movie fetched successfully" });
});

router.put("/", (req, res) => {
  res.send({ httpMethod: "PUT", message: "Movie updated successfully" });
});

router.delete("/", (req, res) => {
  res.send({ httpMethod: "DELETE", message: "Movie deleted successfully" });
});

export default router;
