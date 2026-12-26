import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import noteRoutes from "./routes/note.route.js"
import cors from "cors"

const app = express()
dotenv.config()
const port = Number(process.env.PORT) || 4500
const mongoUrl = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/notetracking"

// parse JSON bodies
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// enable CORS for all routes
app.use(cors())

//database connection
mongoose
    .connect(mongoUrl, { serverSelectionTimeoutMS: 5000 })
    .then(() => console.log("Connected to MongoDB"))
    .catch((error) => console.error("An error occured connecting to MongoDB:", error))

//router middleware
app.use("/api/v1/noteapp", noteRoutes)

app.listen(port, () => {
    console.log(`server is running on ${port}`)
})
