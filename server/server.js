const express = require('express')
const cors = require('cors')
const connectDB = require("./db")
const User = require("./models/User")


const app = express()

app.use(cors())
app.use(express.json())

connectDB();

app.post("/users", async (req, res) => {
    const { name, email } = req.body;
    const newUser = new User({ name, email });
    await newUser.save();
    res.status(201).json(newUser);
});

app.get("/users", async (req, res) => {
    const users = await User.find();
    res.json(users);
});

app.put("/users/:id", async (req, res) => {
    await User.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Updated successfully" });
});

app.delete("users/:id", async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Successfully deleted" })
})

app.listen(5000, () => console.log("Server running on port http://localhost:5000"));

