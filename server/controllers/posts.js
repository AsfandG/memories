import Post from "../models/posts.js";

export const getPosts = async (req, res) => {
  try {
    const posts = await Post.find();
    res.status(200).json({ success: true, posts });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createPost = async (req, res) => {
  const data = req.body;
  const newPost = new Post(data);
  try {
    await newPost.save();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
