const express = require("express");
const routerApi = require("./routes/routerApi");

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API running");
});

routerApi(app);

app.listen(port, () => {
  console.log("Server running on port " + port);
});
