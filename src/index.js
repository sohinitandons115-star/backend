const express = require('express');
const postRoutes = require('./routes/posts.routes');

const app = express();

app.use(express.json());

// mount routes
app.use('/api/v1/posts', postRoutes);

module.exports = app;
