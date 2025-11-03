const mongoose = require('mongoose')

const connectDb = async()=>{
   await mongoose.connect('mongodb+srv://sandeepavalamaxpo_db_user:JS9HIsg65qS1W202@cluster0.cs96dch.mongodb.net/devTinde')

}

module.exports = connectDb



// const mongoose = require('mongoose');

// const connectDB = async () => {
//   console.log("Connecting to MongoDB...");

//   try {
//     await mongoose.connect(
//       'mongodb+srv://sandeepavalamaxpo_db_user:JS9HIsg65qS1W202@cluster0.cs96dch.mongodb.net/devTinde'
//     );
//     console.log("✅ MongoDB connected successfully");
//   } catch (error) {
//     console.error("❌ MongoDB connection failed:", error.message);
//     throw error;
//   }
// };

// module.exports = connectDB;
