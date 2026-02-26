const express = require("express");
const app = express();
const path = require("path");
app.use(express.static(path.join(__dirname, "public")));

app.get("/api", (req, res) => {
  res.json([
    { id: 1, name: "Shubham", age: 22 },
    { id: 2, name: "Rahul", age: 24 },
    { id: 3, name: "Aman", age: 21 },
    { id: 4, name: "Priya", age: 23 },
  ]);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
