import { prisma } from "../config/db.js";

// Create movie
const createMovie = async (req, res) => {
  const { title, overview, releaseYear, genres, runtime, posterUrl } =
    req.body;

  if (!title || !releaseYear) {
    return res
      .status(400)
      .json({ error: "Title and release year are required" });
  }

  try {
    const movie = await prisma.movie.create({
      data: {
        title,
        overview,
        releaseYear: Number(releaseYear),
        genres: genres || [],
        runtime: runtime ? Number(runtime) : null,
        posterUrl,
        createdBy: req.user.id,
      },
    });

    return res.status(201).json({
      message: "Movie created successfully",
      movie,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ error: "Failed to create movie", message: error.message });
  }
};

export { createMovie };
