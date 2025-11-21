import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// MongoDB connection
mongoose
  .connect(
    "mongodb+srv://tarunsai432:tarunsai123@cluster0.uvujg.mongodb.net/resumeDB?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Schema
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  number: String,
  experience: String,
  resume: String,
});

const User = mongoose.model("User", UserSchema);

// Route to save data
app.post("/submit", async (req, res) => {
  try {
    const data = req.body;
    const user = new User(data);
    await user.save();

    res.json({ message: "Saved to MongoDB" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/list", async (req, res) => {
  try {
    const all = await User.find();
    res.json(all);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(4000, () => console.log("Server running on 4000"));
