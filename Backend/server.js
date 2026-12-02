const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
// Live Server kabhi localhost:5500 aur kabhi 127.0.0.1:5500 kholta hai, is liye dono allow hain
app.use(cors({
origin: ["http://localhost:5500", 
}));

app.use(express.json());

// Contact form API
app.post("/api/contact", (req, res) => {
const { name, email, subject, message } = req.body;

// Server-side validation
if (!name || !email || !subject || !message) {
return res.status(400).json({
success: false,
message: "All fields are required!"
});
}

// Display received data in terminal
console.log("New Contact Form Submission:");
console.log(req.body);

res.status(201).json({
success: true,
message: "Your message has been submitted successfully!"
});
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log(`Server running on port ${PORT}`);
});