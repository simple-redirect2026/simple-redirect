const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// আপনার সঠিক URL-টি নিচে দিন
const TARGET_URL = "https://eat-acces-web.onrender.com/we..."; 

app.get("/", (req, res) => {
  res.redirect(TARGET_URL); // বাইডিফল্ট 302 রিডাইরেক্ট হিসেবে কাজ করবে
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Redirect server is running on port ${PORT}`);
});
