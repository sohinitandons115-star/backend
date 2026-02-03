const express = require('express');
const router = express.Router();

// 1️⃣ import controller
const postController = require('../controllers/posts.controller');

// 2️⃣ connect route to controller
router.get('/', postController.getAllPosts);

module.exports = router;
