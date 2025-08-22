 const express = require('express');
 const router = express.Router();
 const multer = require('multer');
 const path = require('path');
 const Recipe = require('../models/Recipe');
 const auth = require('../middleware/auth');
 // Multer config
 const storage = multer.diskStorage({
 destination: function (req, file, cb) {
 cb(null, 'uploads/');
 },
 filename: function (req, file, cb) {
 const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
 cb(null, unique + path.extname(file.originalname));
 }
 });
 const upload = multer({ storage })

 // Create recipe
 router.post('/', auth, upload.single('photo'), async (req, res) => {
 try {
 const { title, description, ingredients, steps, category } = req.body;
 5
const ingredientsArr = typeof ingredients === 'string' ?
 JSON.parse(ingredients) : ingredients || [];
 const stepsArr = typeof steps === 'string' ? JSON.parse(steps) : steps ||
 [];
 const photoURL = req.file ? `/uploads/${req.file.filename}` : undefined;
 const recipe = await Recipe.create({
 title, description, ingredients: ingredientsArr, steps: stepsArr,
 photoURL, category, author: req.user._id
 });
 await recipe.populate('author', 'name');
 res.json(recipe);
 } catch (err) { res.status(500).json({ message: err.message }); }
 });
 // Get all recipes (with filters & simple pagination)
 router.get('/', async (req, res) => {
 try {
 const { category, sort, page = 1, limit = 12 } = req.query;
 let q = {};
 if (category) q.category = category;
 const skip = (Math.max(1, page)-1) * limit;
 let recipes = await Recipe.find(q).populate('author', 'name').sort({
 createdAt:-1 }).skip(skip).limit(parseInt(limit));
 if (sort === 'rating') recipes = recipes.sort((a,b) => (b.avgRating || 0)
(a.avgRating || 0));
 res.json(recipes);
 } catch (err) { res.status(500).json({ message: err.message }); }
 });
 // Get single recipe
 router.get('/:id', async (req, res) => {
 try {
 const recipe = await Recipe.findById(req.params.id).populate('author',
 'name').populate('comments.user', 'name');
 if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
 res.json(recipe);
 } catch (err) { res.status(500).json({ message: err.message }); }
 });
 // Update recipe
 router.put('/:id', auth, upload.single('photo'), async (req, res) => {
 try {
 const recipe = await Recipe.findById(req.params.id);
 if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
 if (!recipe.author.equals(req.user._id)) return res.status(403).json({
 message: 'Not author' });
 const { title, description, ingredients, steps, category } = req.body;
 if (title) recipe.title = title;
 6
if (description) recipe.description = description;
 if (ingredients) recipe.ingredients = typeof ingredients === 'string' ?
 JSON.parse(ingredients) : ingredients;
 if (steps) recipe.steps = typeof steps === 'string' ? JSON.parse(steps) :
 steps;
 if (category) recipe.category = category;
 if (req.file) recipe.photoURL = `/uploads/${req.file.filename}`;
 await recipe.save();
 res.json(recipe);
 } catch (err) { res.status(500).json({ message: err.message }); }
 });
 // Delete recipe
 router.delete('/:id', auth, async (req, res) => {
 try {
 const recipe = await Recipe.findById(req.params.id);
 if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
 if (!recipe.author.equals(req.user._id)) return res.status(403).json({
 message: 'Not author' });
 await recipe.remove();
 res.json({ message: 'Deleted' });
 } catch (err) { res.status(500).json({ message: err.message }); }
 });
 // Post comment
 router.post('/:id/comments', auth, async (req, res) => {
 try {
 const recipe = await Recipe.findById(req.params.id);
 if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
 recipe.comments.push({ user: req.user._id, text: req.body.text });
 await recipe.save();
 await recipe.populate('comments.user', 'name');
 res.json(recipe);
 } catch (err) { res.status(500).json({ message: err.message }); }
 });
 // Rate recipe
 router.post('/:id/rating', auth, async (req, res) => {
 try {
 const { rating } = req.body; // 1..5
 if (!rating || rating < 1 || rating > 5) return res.status(400).json({
 message: 'Invalid rating' });
 const recipe = await Recipe.findById(req.params.id);
 if (!recipe) return res.status(404).json({ message: 'Recipe not found' });
 const existing = recipe.ratings.find(r => r.user.equals(req.user._id));
 if (existing) existing.value = rating; else recipe.ratings.push({ user:
 req.user._id, value: rating });
 await recipe.save();
 7
res.json({ avgRating: recipe.avgRating, count: recipe.ratings.length });
 } catch (err) { res.status(500).json({ message: err.message }); }
 });
 // Favorite/unfavorite
 router.post('/:id/favorite', auth, async (req, res) => {
 try {
 const recipeId = req.params.id;
 const user = req.user;
 const idx = user.favorites.findIndex(id => id.equals(recipeId));
 if (idx >= 0) { user.favorites.splice(idx, 1); } else {
 user.favorites.push(recipeId); }
 await user.save();
 res.json({ favorites: user.favorites });
 } catch (err) { res.status(500).json({ message: err.message }); }
 });
 module.exports = router;