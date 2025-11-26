// backend/controllers/recipeController.js
const Recipe = require("../models/recipe");

// Convert string / comma-separated → Array
function ensureArray(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  if (typeof value === "string") {
    if (value.includes(",")) {
      return value.split(",").map(v => v.trim()).filter(Boolean);
    }
    try {
      const parsed = JSON.parse(value);
      if (Array.isArray(parsed)) return parsed;
    } catch (e) {}
    return [value.trim()];
  }
  return [];
}

/* ------------------------------
    CREATE Recipe
------------------------------ */
exports.createRecipe = async (req, res) => {
  try {
    req.body.ingredients = ensureArray(req.body.ingredients);
    req.body.steps = ensureArray(req.body.steps);

    if (req.file) req.body.image = "/uploads/" + req.file.filename;

    const recipe = await Recipe.create(req.body);
    res.json(recipe);
  } catch (err) {
    console.error("Create Error:", err);
    res.status(500).json({ error: "Failed to create recipe" });
  }
};

/* ------------------------------
    GET All Recipes (Search, Category, Type)
------------------------------ */
exports.getRecipes = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 100, 
      search = "", 
      category = "", 
      type = "" 
    } = req.query;

    const q = {};

    // Search by title
    if (search) q.title = { $regex: search, $options: "i" };

    // Filter by category (Breakfast / Lunch / Snacks / Dinner)
    if (category) q.category = category;

    // Filter by type (South-Indian, North-Indian, Featured)
    if (type) q.type = type;

    const skip = (page - 1) * limit;

    const [items, total] = await Promise.all([
      Recipe.find(q)
        .sort({ createdAt: -1 })
        .skip(Number(skip))
        .limit(Number(limit)),
      Recipe.countDocuments(q),
    ]);

    res.json({
      items,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
    });
  } catch (err) {
    console.error("Get Error:", err);
    res.status(500).json({ error: "Failed to fetch recipes" });
  }
};

/* ------------------------------
    GET Recipes By Category (fix for repeats)
------------------------------ */
exports.getByCategory = async (req, res) => {
  try {
    const category = req.params.category;

    const recipes = await Recipe.find({ category })
      .sort({ createdAt: -1 });

    res.json(recipes);
  } catch (err) {
    console.error("Category Error:", err);
    res.status(500).json({ error: "Failed to fetch category recipes" });
  }
};

/* ------------------------------
    GET Recipes By Type (North, South, Featured)
------------------------------ */
exports.getByType = async (req, res) => {
  try {
    const type = req.params.type;

    const recipes = await Recipe.find({ type })
      .sort({ createdAt: -1 });

    res.json(recipes);
  } catch (err) {
    console.error("Type Error:", err);
    res.status(500).json({ error: "Failed to fetch type recipes" });
  }
};

/* ------------------------------
    GET Single Recipe
------------------------------ */
exports.getRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ error: "Recipe not found" });
    res.json(recipe);
  } catch (err) {
    console.error("Get One Error:", err);
    res.status(500).json({ error: "Failed to fetch recipe" });
  }
};

/* ------------------------------
    UPDATE Recipe
------------------------------ */
exports.updateRecipe = async (req, res) => {
  try {
    req.body.ingredients = ensureArray(req.body.ingredients);
    req.body.steps = ensureArray(req.body.steps);

    if (req.file) req.body.image = "/uploads/" + req.file.filename;

    const updated = await Recipe.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    console.error("Update Error:", err);
    res.status(500).json({ error: "Failed to update recipe" });
  }
};

/* ------------------------------
    DELETE Recipe
------------------------------ */
exports.deleteRecipe = async (req, res) => {
  try {
    await Recipe.findByIdAndDelete(req.params.id);
    res.json({ message: "Recipe deleted" });
  } catch (err) {
    console.error("Delete Error:", err);
    res.status(500).json({ error: "Failed to delete recipe" });
  }
};

/* ------------------------------
    LIKE Recipe
------------------------------ */
exports.toggleLike = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ error: "Recipe not found" });

    recipe.likes = (recipe.likes || 0) + 1;
    await recipe.save();

    res.json(recipe);
  } catch (err) {
    console.error("Like Error:", err);
    res.status(500).json({ error: "Failed to toggle like" });
  }
};

/* ------------------------------
    RATE Recipe
------------------------------ */
exports.rateRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ error: "Recipe not found" });

    const rating = Number(req.body.rating || 0);
    if (rating < 1 || rating > 5)
      return res.status(400).json({ error: "Invalid rating" });

    recipe.rating = rating;
    await recipe.save();

    res.json(recipe);
  } catch (err) {
    console.error("Rate Error:", err);
    res.status(500).json({ error: "Failed to rate recipe" });
  }
};

/* ------------------------------
    COMMENT on Recipe
------------------------------ */
exports.addComment = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ error: "Recipe not found" });

    recipe.comments = recipe.comments || [];
    recipe.comments.push({
      text: req.body.comment,
      date: new Date(),
    });

    await recipe.save();
    res.json(recipe);
  } catch (err) {
    console.error("Comment Error:", err);
    res.status(500).json({ error: "Failed to add comment" });
  }
};

/* ------------------------------
    FAVORITE Recipe
------------------------------ */
exports.toggleFavorite = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) return res.status(404).json({ error: "Recipe not found" });

    recipe.favorite = !recipe.favorite;
    await recipe.save();

    res.json(recipe);
  } catch (err) {
    console.error("Favorite Error:", err);
    res.status(500).json({ error: "Failed to toggle favorite" });
  }
};

