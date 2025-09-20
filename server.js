// Load environment variables
require('dotenv').config();

const path = require('path');
const express = require('express');
const bodyParser = require('body-parser');
const layouts = require('express-ejs-layouts');

// Create app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Views setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(layouts);
app.set('layout', 'layout');

// Expose Razorpay key to frontend templates
app.locals.RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || '';

// Routes (require AFTER app is created)
const router = require('./routes');   // or './routes/index'
app.use('/', router);
const layouts = require('express-ejs-layouts');
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(layouts);
app.set('layout', 'layout');         // uses views/layout.ejs


// Start server
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
