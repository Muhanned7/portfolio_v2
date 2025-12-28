const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Use express-ejs-layouts
app.use(expressLayouts);
app.set('layout', 'layout'); // Set default layout file

// Static files
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.json());                      // Parse JSON bodies
app.use(express.urlencoded({ extended: true }));
//app.use('/', require('./routes/index'));
app.use('/api', require('./routes/api'));
//app.use('/users', require('./routes/users'));

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something broke!');
});

// Routes
app.get('/', (req, res) => {
    res.render('index', {
        title: 'Muhanned - Software Developer & AI Engineer'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});