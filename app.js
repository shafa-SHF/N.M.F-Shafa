const express = require('express');
const path = require('path');

const app = express();
app.use(express.static(path.join(__dirname, 'public')));

const indexRouter = require('./routes/index'); // link to routes/index.js

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use('/', indexRouter);

app.listen(3000, () => {
  console.log('✅ Server running at http://localhost:3000');
});



