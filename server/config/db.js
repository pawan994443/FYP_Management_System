import mongoose from "mongoose";

export const connectDB = async () => {
try {
await mongoose.connect(process.env.MONGODB_URI, {
dbName: "fyp_management_system"
});

    console.log("Database connected successfully!");

} catch (error) {
    console.error("Database connection failed:", error);
    throw error;
}


};
