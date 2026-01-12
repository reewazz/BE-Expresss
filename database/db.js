
import mongoose from "mongoose";
export const connectDB = async () => {

//   const url = process.env.MONGODB_URL
  try {
    const connection = await mongoose.connect(process.env.MONGODB_URL);
    console.log("connection success");
  } 
  catch (error) {
    console.error("error in connection", error);
  }
 
};