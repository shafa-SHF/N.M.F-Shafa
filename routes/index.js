const express = require('express');
const router = express.Router();

// Home page
router.get('/', (req, res) => {
  res.render('index', { title: 'Home', message: 'Welcome to my page' });
});

// About page
router.get('/about', (req, res) => {
  res.render('about', { title: 'About Us', message: 'This is the About Page.' });
});

module.exports = router;





