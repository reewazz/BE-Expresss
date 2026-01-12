import mongoose from 'mongoose';
const { Schema } = mongoose;

const categorySchema = new Schema({
//   title: String, // String is shorthand for {type: String}
  name : {
    type: String,
    required: true
  },
  description: String,

  

});

const Category = mongoose.model("Category",categorySchema)

export default Category