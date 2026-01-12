import Blog from "../model/blog.js";

export const createBlog = async (req, res) => {
  try {

    
   const createdBlog = await Blog.create(req.body);
    res.json(createdBlog)
  } catch (error) {
    console.error(error);
    res.sendStatus(400);
  }
}