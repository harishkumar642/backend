
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello HTTP its harishkumar");
});

app.listen(3000);
