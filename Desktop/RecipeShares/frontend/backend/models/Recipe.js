const mongoose = require('mongoose');
 const CommentSchema = new mongoose.Schema({
 user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
 text: String,
 createdAt: { type: Date, default: Date.now }
 });
 const RatingSchema = new mongoose.Schema({
 user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
 value: { type: Number, min: 1, max: 5 }
 });
 const RecipeSchema = new mongoose.Schema({
 title: { type: String, required: true },
 description: String,
 ingredients: [String],
 steps: [String],
 photoURL: String, // path to uploaded image
 category: String,
 author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
 comments: [CommentSchema],
 ratings: [RatingSchema],
 createdAt: { type: Date, default: Date.now }
 });
 RecipeSchema.virtual('avgRating').get(function() {
 if (!this.ratings || this.ratings.length === 0) return 0;
 const sum = this.ratings.reduce((s, r) => s + r.value, 0);
 return +(sum / this.ratings.length).toFixed(2);
 });
 RecipeSchema.set('toJSON', { virtuals: true });
 module.exports = mongoose.model('Recipe', RecipeSchema);
 