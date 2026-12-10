import dns from "node:dns";
dns.setServers(["8.8.8.8", "8.8.4.4"]);
import { connectDB } from "./config/db.js";
import app from "./app.js";


connectDB();


const PORT = process.env.PORT || 4000;

const server = app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});


process.on("unhandledRejection", (err) => {
    console.error(`Unhandled Rejection: ${err.message}`);

    server.close(() => {
        process.exit(1);
    });
});

process.on("uncaughtException", (err) => {
    console.error(`Uncaught Exception: ${err.message}`);

    process.exit(1);
});

export default server;