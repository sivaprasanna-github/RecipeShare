// backend/routes/recipe.js
const express = require("express");
const router = express.Router();
const {
  createRecipe,
  getRecipes,
  getRecipe,
  updateRecipe,
  deleteRecipe,
  toggleLike,
  rateRecipe,
  addComment,
  toggleFavorite,
  getByCategory,
  getByType
} = require("../controllers/recipeController");

const upload = require("../middleware/upload");

// CRUD
router.post("/", upload.single("image"), createRecipe);
router.get("/", getRecipes);
router.get("/:id", getRecipe);
router.put("/:id", upload.single("image"), updateRecipe);
router.delete("/:id", deleteRecipe);

// Extra
router.post("/:id/like", toggleLike);
router.post("/:id/rate", rateRecipe);
router.post("/:id/comment", addComment);
router.post("/:id/favorite", toggleFavorite);

// Category routes
router.get("/category/:category", getByCategory);

// Type routes (North-Indian / South-Indian / Featured)
router.get("/type/:type", getByType);

module.exports = router;

