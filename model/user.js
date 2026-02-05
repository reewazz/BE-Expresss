import mongoose from 'mongoose';
const { Schema } = mongoose;

// const ROLES_ENUM = {
//     USER : 'user',
//     ADMIN : 'admin',
//     VENDOR : 'vendor'
//  }

const userSchema = new Schema({
  name : {
    type: String,
    required: true
  },
  email: String,
  password:String,
//   roles: "admin" || "user" || "vendor"


});

const User = mongoose.model("User",userSchema)

export default User