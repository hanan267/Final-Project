const express = require("express");
const app = express();
const port = process.env.PORT || 5501; // use 5501 if 5500 is busy


// DB connection
const dbConnection = require("./DataBase/dbConfig");

// Middleware to parse JSON
app.use(express.json());

// Routes
const userRoute = require("./routes/userRoute");
const questionRoute = require("./routes/questionRoute");
const answerRoute = require("./routes/answerRoute");

// Use routes
app.use("/api/users", userRoute);
app.use("/api/question", questionRoute);
app.use("/api/answer", answerRoute);

// Start server
async function start() {
    try {
        await dbConnection; // ensure DB connection works
        app.listen(port, () => {
            console.log(`Server running on http://localhost:${port}`);
        });
    } catch (err) {
        console.error("Failed to start server:", err);
    }
}

start();
