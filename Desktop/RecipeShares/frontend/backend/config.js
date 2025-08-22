require('dotenv').config();
 module.exports = {
 PORT: process.env.PORT || 5000,
 MONGO_URI: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/recipeshare',
 JWT_SECRET: process.env.JWT_SECRET || 'replace_this_with_secret'
 };