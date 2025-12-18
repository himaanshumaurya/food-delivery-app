import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect(
        "mongodb+srv://db_user:tm1S5hq6GlnQT3t0@cluster0.6lwnzhh.mongodb.net/food-del-web?retryWrites=true&w=majority&appName=Cluster0"
      )
      .then(() => {
        console.log("MongoDB connected");
      });
};
//   "mongodb+srv://db_user:tm1S5hq6GlnQT3t0@cluster0.6lwnzhh.mongodb.net/food-del-web"
