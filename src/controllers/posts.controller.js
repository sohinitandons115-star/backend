// src/controllers/posts.controller.js

// Controller = handles request + response
const getAllPosts = (req, res) => {

  // temporary dummy data (for testing)
  const posts = [
    { id: 1, title: "Controller Post 1" },
    { id: 2, title: "Controller Post 2" }
  ];

  res.status(200).json({
    message: "Route handled by postController.getAllPosts",
    data: posts
  });
};

// export
module.exports = {
  getAllPosts
};
