import Blog from "../model/blog.js";

export const createBlog = async (req, res) => {
  try {
    const blogImage = req.file;
    console.log(blogImage)

    const createdBlog = await Blog.create({
      ...req.body,
      blogImage: `uploads/${req.file.filename}`,
    });

    res.json(createdBlog);
  } catch (error) {
    console.error(error);
    res.sendStatus(400);
  }
};
