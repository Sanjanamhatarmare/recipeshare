//  const express = require('express');
//  const mongoose = require('mongoose');
//  const cors = require('cors');
//  const path = require('path');
//  const fs = require('fs');
//  const { PORT, MONGO_URI } = require('./config');
//  const app = express();
//  app.use(cors());
//  app.use(express.json());
//  // ensure uploads folder exists
//  const uploadsDir = path.join(__dirname, 'uploads');
//  if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);
//  app.use('/uploads', express.static(uploadsDir));
//  // connect DB
//  mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
//  .then(() => console.log('Mongo connected'))
//  .catch(err => console.error(err));
//  // routes
//  app.use('/api/auth', require('./routes/auth'));
//  app.use('/api/recipes', require('./routes/recipes'));

//app.get('/', (req, res) => res.send('RecipeShare API is running'));
// app.listen(PORT, () => console.log('Server running on', PORT));

 const express = require("express");
const app = express();

app.use(express.json()); // for parsing JSON

app.get("/", (req, res) => {
  res.send("🚀 Backend is running successfully!");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
