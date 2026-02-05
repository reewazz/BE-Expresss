import mongoose from 'mongoose';
const { Schema } = mongoose;

const blogSchema = new Schema({
//   title: String, // String is shorthand for {type: String}
  title : {
    type: String,
    required: true
  },
  author: String,
  description: String,
  blogImage : String,
  

  category : {
    type:mongoose.Schema.Types.ObjectId,
    ref : "Category"
  } 

});

const Blog = mongoose.model("Blog",blogSchema)

export default Blog