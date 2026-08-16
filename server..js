const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

const TARGET_URL = "https://example.com/";

app.get("/", (req, res) => {
  res.redirect(302, TARGET_URL);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("Redirect server is running");
});